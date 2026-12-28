# Vijay Pratap portfolio

This is the editable Astro project. The ZIP is for your computer. Netlify builds the website from the extracted project files in GitHub.

## Preview without updating main

1. In GitHub Desktop, clone https://github.com/pirevi/vijay-portfolio-temp into a new empty folder. Leave any existing working folder alone.
2. Select main, then choose Branch > New branch. Name it development and create it from main. Check that Current branch shows development.
3. Extract the ZIP into a separate folder. In the fresh clone only, replace the src and public folders with the extracted versions. Copy the remaining extracted files into the root of the clone, replacing matching files. Preserve the hidden .git folder.
4. Review the changes in GitHub Desktop. Check the phone link in src/pages/contact.astro before sharing. The number is visible in the source even though the page displays only Tap to call. A public repository exposes development files too.
5. Commit to development and publish the branch when ready. If Netlify is connected to this repository with main as production and Deploy Previews enabled, open a pull request from development to main and check the preview link. Leave the pull request unmerged during review.

## Run locally

Install Node.js 22. Open the project folder in VS Code. In Terminal > New Terminal, run npm ci and then npm run dev. Open the local URL printed in the terminal. Stop the server with Ctrl+C. Run npm run build to generate dist for static hosting.

## Articles

The 167 entries are under src/content/portfolio. For a new story, create a new folder with a unique lowercase hyphenated name and add index.md. Use an existing article as a template. Keep title, description, date, tags and category. Add a short logline for the homepage. A thumbnail is optional. See src/content/config.ts for allowed categories. Keep private drafts off public branches. A browser-based editor is a separate setup step.
