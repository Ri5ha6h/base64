# Base64 String Size Calculator

A simple Node.js script that calculates the decoded size of a base64 encoded string in multiple units (bytes, KB, MB, GB, TB).

## What it does

This script:
1. Reads a base64 encoded string from `base64String.txt`
2. Decodes it and calculates the size in bytes
3. Converts the size to KB, MB, GB, and TB (using binary units, 1024-based)
4. Saves the results to a timestamped file in the `base64Result` folder

## Requirements

- One of the following runtimes: Node.js, Bun, or Deno

## Usage

1. Place your base64 encoded string in `base64String.txt` in the same directory as the script

2. Run the script with your preferred runtime:

### Using Node.js

```bash
# Option 1: Using tsx (recommended)
npx tsx Base64StringSize.ts

# Option 2: Using ts-node
npx ts-node Base64StringSize.ts

# Option 3: Compile first, then run
tsc Base64StringSize.ts && node Base64StringSize.js
```

### Using Bun

```bash
bun Base64StringSize.ts
```

### Using Deno

```bash
deno run --allow-read --allow-write Base64StringSize.ts
```

3. The results will be saved in the `base64Result` folder with a filename like `base64{timestamp}.txt`

## Output Format

The result file contains a JSON object with the following structure:
```json
{
  "bytes": 1234,
  "kb": 1.205078125,
  "mb": 0.0011768341064453125,
  "gb": 0.0000011492510805130005,
  "tb": 0.0000000011223155083134769
}
```

## File Structure

```
base64/
├── Base64StringSize.ts    # Main script
├── base64String.txt        # Input file (place your base64 string here)
├── base64Result/          # Output directory (created automatically)
│   └── base64{timestamp}.txt
└── README.md
```

## Notes

- The script uses binary units (1024-based) for conversions
- The `base64Result` directory is created automatically if it doesn't exist
- Each run creates a new file with a unique timestamp to avoid overwriting previous results
