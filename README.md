# ALXPV

This is my personal portfolio. It is a work always in progress.

Here are my social media links in case you want to get in touch:
- LinkedIn: https://www.linkedin.com/in/paiva240/
- X (Twitter): https://x.com/Alexaandrepaiva

## Blog

Use Node 22.13+ with native SQLite support. The versioned database is
`data/articles.sqlite`. Only save articles intended for publication.

Export a record as a template, edit the JSON and save it from the repository root.

```sh
npm run --silent article -- export horizonte > /tmp/article.json
# Change slug for a new article. Reusing a slug updates that article.
npm run article -- save /tmp/article.json
npm run check
npm run build
```

Use a lowercase hyphenated slug, a calendar date in YYYY-MM-DD format and
translations under en, es and pt. Each translation contains title, topic,
summary and a paragraphs array of plain strings. The date is for ordering,
not scheduling. Restart the dev server after changing data, then review
`/#blog`, `/blog` and `/blog/<slug>`. Commit the SQLite file and deploy to publish.
