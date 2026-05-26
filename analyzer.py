import os
from neo4j import GraphDatabase
import google.generativeai as genai

# --- CONFIGURATION ---
# Replace with the key you just copied
genai.configure(api_key="AIzaSyC-faKtFCe7lLRjPSwGOPD6VhyUTCRs1SY")

# Replace with your latest Neo4j Aura details
NEO4J_URI = "neo4j+s://58cddad1.databases.neo4j.io:7687"
NEO4J_USER = "neo4j"
NEO4J_PASSWORD = "AQ3Grk6IrVkM1klYwA8_Sb-2iGTohiavgCXTP7pHw_I"

class SARGuardAnalyzer:
    def __init__(self):
        self.driver = GraphDatabase.driver(NEO4J_URI, auth=(NEO4J_USER, NEO4J_PASSWORD))
        self.model = genai.GenerativeModel('gemini-1.5-pro')

    def close(self):
        self.driver.close()

    def get_transaction_story(self, account_id):
        """Fetches a chain of transactions to give Gemini context."""
        with self.driver.session() as session:
            # This query looks for the account and its immediate outgoing transfers
            query = """
            MATCH (a:Account {id: $acc_id})-[r:TRANSFERRED_TO]->(b:Account)
            RETURN a.id AS sender, b.id AS receiver, r.amount AS amount, r.timestamp AS date
            LIMIT 10
            """
            result = session.run(query, acc_id=account_id)
            
            records = list(result)
            if not records:
                return "No recent transaction patterns found for this account."

            story = f"Transaction History for Account {account_id}:\n"
            for rec in records:
                story += f"- Sent ${rec['amount']} to Account {rec['receiver']} on {rec['date']}\n"
            return story

    def analyze_red_flags(self, account_id):
        """Sends the graph data to Gemini for AML analysis."""
        context = self.get_transaction_story(account_id)
        
        prompt = f"""
        You are an AI Compliance Officer for a major bank. 
        Analyze the following transaction chain for 'Invisible Red Flags' such as:
        1. Layering (rapidly moving money to hide its origin).
        2. Structuring (breaking large sums into small transactions).
        3. Unusual frequency or circular patterns.

        Data:
        {context}

        Provide a 'Risk Score' (0-100) and a concise technical explanation for your score.
        """
        
        response = self.model.generate_content(prompt)
        return response.text

# --- EXECUTION ---
if __name__ == "__main__":
    analyzer = SARGuardAnalyzer()
    try:
        # Replace 'ACC1' with an actual account ID currently in your Neo4j database
        print("--- SARGuard AI Analysis ---")
        report = analyzer.analyze_red_flags("ACC_TEST_001") 
        print(report)
    finally:
        analyzer.close()