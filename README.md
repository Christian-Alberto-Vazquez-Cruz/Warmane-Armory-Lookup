# Warmane-Armory-Lookup
Currently non-functional due to Cloudflare protection implemented on the Warmane domain.  
> It's main purpose was to ease Guild Master with loot distribution under the **Loot Council** system, providing a way of easily managing their current roaster gear.

# Requirements 
- **Node JS** - Any recent version

# Usage 
1.- Navigate to the project directory.

2.- Modify the roaster array located in the **main.js** file to match your guild's roaster. EEach player must be separated by a comma and wrapped in quotes. Example: **const roaster = ["Player1", "Player2", "Player3", ...]**  

3.- Open your preferred  terminal emulator (cmd, powershell, bash) in the directory and use **npm start**.

# How it works
- Each attempt to retrieve player information will be displayed in the console.
- Once the task is complete, the console will show **Done**.
- A file named **players.json** will be generated containing your roster’s data.

# Additional Notes
There used to be a simple frontend app that consumed the JSON and displayed a UI for it, but it wasn't quite finished yet 




