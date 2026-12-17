# XargonWan — Open-source portfolio

An independent, static, privacy-minded portfolio, powered by **Jekyll + GitHub Pages**. No database, paid account, runtime API key, or analytics.

## Edit without ChatGPT

Open **`_data/content.yml`** in GitHub and click the pencil icon. Edit site copy, add or delete projects in `projects:` or articles in `press:`. Commit. GitHub Pages automatically rebuilds.

Example project:

```yaml
  - name: My Project
    type: Linux / Tools
    label: New
    description: A one-sentence public description.
    tags: [Bash, Linux, Open Source]
    url: https://github.com/XargonWan/my-project
    github: https://github.com/XargonWan/my-project
    role: founder # or contributor
    icon: res/my-project.svg
    featured: false
```

Keep two spaces indentation. Quote strings if they contain `:`. Avoid private information in the YAML, the public repository, commits, screenshots, and git history.

## Deploy at no cost

1. Create a **public** repository named `XargonWan.github.io` on GitHub. If that name is already in use, create a different repo, then set `baseurl: "/REPOSITORY_NAME"` in `_config.yml`.
2. Upload the complete contents of this folder into its default branch. The repository must have `_config.yml`, `index.html`, `_layouts/`, `_data/`, and `assets/` at its root.
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**. Choose your default branch and `/ (root)`.
4. Open `https://xargonwan.github.io/` (or `https://xargonwan.github.io/REPOSITORY_NAME/` for a project repo).

GitHub Pages is free for public repositories under GitHub Free. The site source and commit history are public.

## Local editing

Install Ruby, Bundler, and Jekyll; run `bundle install` then `bundle exec jekyll serve`. Alternatively edit YAML on GitHub without local tools.

## Design / content

- Edit appearance in `assets/css/style.css`.
- Edit page structure in `index.html`.
- Edit document metadata in `_config.yml` and `_layouts/default.html`.
- External media links are user-supplied; article titles and interview participation are not independently validated due to website access restrictions. Review before publishing.
- Google Fonts are loaded from external servers; to avoid external requests, remove the font `<link>` tags from `_layouts/default.html` and the fallback system fonts will be used.

## Licensing

Website template code: MIT (see LICENSE). Content and project names are owned by their respective authors; linking to a project does not transfer rights to its assets.

## Theme and project roles

Set `theme.highlight` in `_data/content.yml` to a quoted CSS hex color. Each project must have `role: founder` or `role: contributor`. Place its SVG, PNG or WebP logo in `res/` and set `icon: res/filename.svg`. The supplied icons are placeholder artwork, not official logos. Review the initial role assignments before publishing. The static favicon and placeholder artwork can be edited separately.

## Technical skills

Edit the `skills` list in `_data/content.yml` to add or change a skill category.

```yaml
skills:
  - name: Cloud & Infrastructure
    code: CLD
    technologies: [AWS, Google Cloud, Terraform]
```

The skills section is generated automatically. No CV or private personal details are included.

## Avatar

Set `site.avatar` in `_data/content.yml` to your public GitHub avatar URL. The header, hero, footer and favicon use this value. GitHub serves the image directly; updates may be subject to browser caching.

## Contact form (Formspree)

1. Create a form at https://formspree.io/ and verify your private recipient email there.
2. Copy the ID from the endpoint `https://formspree.io/f/FORM_ID`.
3. In `_data/content.yml`, set `contact.enabled: true` and `contact.form_id` to that ID. Never put your recipient email in this repository.
4. In Formspree settings, enable available spam filtering and CAPTCHA/domain restrictions if supported by your plan. The form includes a `_gotcha` honeypot, but it does not stop every bot.
5. Deploy and send a test message. Verify delivery and spam handling.

The form is hidden until enabled with a nonempty ID. It uses standard HTML POST and Formspree's hosted response page; no JavaScript or API secret is needed.

## Languages and public links

Edit `_data/content.yml`. Translatable fields accept a mapping:

```yaml
name:
  en: "Example"
  it: "Esempio"
  jp: "例"
```

English is the fallback; plain strings remain unchanged in every language. Browser `ja` maps to the YAML key `jp`. Manual selection is stored locally. Article titles remain in their original language. Add social links under `links` with `name` and `url`. No backend is needed for language switching.

## Automatic publishing

Create a public repository named `XargonWan.github.io`, push this directory to `main`, and select **Settings → Pages → Source → GitHub Actions**. Run the Publish portfolio workflow manually if necessary. Subsequent pushes to main automatically rebuild and deploy the site.
