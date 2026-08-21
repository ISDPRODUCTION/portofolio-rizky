import os
import sys
from browser_use_sdk.v4 import BrowserUse

def main():
    # Check if API key is set
    if not os.environ.get("BROWSER_USE_API_KEY"):
        print("Error: BROWSER_USE_API_KEY environment variable is not set.")
        print("Please get one from https://cloud.browser-use.com/settings?tab=api-keys")
        print("And set it in your terminal before running this script.")
        sys.exit(1)

    # Get task from command line arguments or use a default
    if len(sys.argv) > 1:
        task = " ".join(sys.argv[1:])
    else:
        task = input("Enter the web automation task (e.g., 'Go to ycombinator.com and find the top story'): ")

    print(f"Starting agent with task: '{task}'")
    
    # Initialize the Browser Use client
    client = BrowserUse()
    
    # Create a new run using the recommended GPT-5.6 Luna model
    try:
        run = client.runs.create(
            task=task,
            model="gpt-5.6-luna", 
            # We can enable live preview to see what it's doing
            browser_settings={"record": True} 
        )
        print(f"Run created with ID: {run.id}")
        print("Waiting for completion... (This might take a few minutes for complex tasks)")
        
        # Wait for the agent to finish
        completed_run = client.runs.wait_for_completion(run.id)
        
        print("\n--- Result ---")
        print(completed_run.result)
        print("--------------")
        
    except Exception as e:
        print(f"\nAn error occurred: {e}")

if __name__ == "__main__":
    main()
