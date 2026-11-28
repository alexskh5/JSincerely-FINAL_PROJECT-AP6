# Publish to alexskh5/JSincerely

Your repository is https://github.com/alexskh5/JSincerely. The source files are already prepared in `/Users/samalexies/Desktop/AP6_Act1_DelaPena`. Upload the project contents directly into the repository root, so `index.html` and `README.md` are at the top level.

## First upload from VS Code

Open the Desktop project folder in VS Code, then open Terminal → New Terminal. Run each command separately. These instructions assume a fresh local folder without an existing Git repository, and an empty remote repository.

```sh
cd "/Users/samalexies/Desktop/AP6_Act1_DelaPena"
npm test
npm run examples
git init -b main
git add .
git status
```

Review the staged list. It should contain the website, docs, examples, tests, and the hidden `.github` folder. It should not contain real student records, tokens, `.env` files, or unrelated coursework. Browser profiles are stored outside the source and are not part of the project upload.

Then run:

```sh
git commit -m "Complete JSincerely final project"
git remote add origin https://github.com/alexskh5/JSincerely.git
git push -u origin main
```

If Git asks for your name/email, configure your own identity or GitHub-provided private commit email; do not use invented details. If a browser sign-in appears, complete it yourself. Do not paste a password or access token into chat. GitHub does not accept your account password for Git HTTPS authentication; use the sign-in flow provided by your credential manager or VS Code.

If a command says the remote already exists, a repository already has commits, or the push is rejected, stop and inspect the message. Do not force-push or delete the remote contents. The existing setup may require different steps; send the error so we can preserve any work already there.

## Check the upload

1. Open https://github.com/alexskh5/JSincerely.
2. Confirm `index.html`, `README.md`, `src/`, `assets/`, `docs/`, `examples/`, `tests/`, and `.github/workflows/checks.yml` are present at the repository root.
3. Open Actions and wait for **Project checks** to finish successfully. If the workflow fails, open its logs and fix the reported issue before submitting.
4. Confirm the README screenshot and relative documentation links display correctly.

## Make a live demo with GitHub Pages

1. Open repository Settings → Pages.
2. Under Build and deployment → Source, select **Deploy from a branch**.
3. Select **main** and **/(root)**, then Save.
4. Wait for GitHub's Pages deployment. Copy the exact website URL displayed by GitHub.
5. Test that URL in a fresh browser session: landing comparison, both pattern lesson links, code runner, themes, and saved progress.

Public repositories support Pages on GitHub Free; private-repository availability depends on the account plan. Use repository visibility permitted by your class and intended audience. A Pages site can be publicly accessible, so publish only information you intend to share.

The usual project-site address for this repository is `https://alexskh5.github.io/JSincerely/`, but treat it as a destination to confirm after deployment, not an already-live site. Keep the capital letters in the repository path. Localhost profiles do not transfer to the Pages origin.

## Submit to your professor

Required source link: https://github.com/alexskh5/JSincerely

Also include the actual live Pages URL if you enable it. Point to README.md and docs/FINAL-REQUIREMENTS.md for setup and requirement evidence. Add any AI-assistance disclosure required by your course.

## Later updates

After making and testing changes in this same folder:

```sh
npm test
git add .
git commit -m "Describe the changes you made"
git push
```

Once Pages is configured to publish from main, subsequent pushes to that branch update the live site.

## Official references

- [Adding locally hosted code to GitHub](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)
- [Configuring a GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
