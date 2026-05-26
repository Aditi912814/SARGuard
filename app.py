from neo4j import GraphDatabase

URI = "neo4j+ssc://76510f4a.databases.neo4j.io"
AUTH = ("neo4j", "79764QN10hzREJqjPttme8bQzb2-du0mGbC1Uy_1q7Q")

with GraphDatabase.driver(URI, auth=AUTH) as driver:
    driver.verify_connectivity()
    print("--- SARGuard Connection: SUCCESS ---")
