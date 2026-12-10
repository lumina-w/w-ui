# Roadmap

Everything w-ui still has to cover, from the inventory of wavival.dev, Lúmina W page, Blog W and
Lúmina W OS (front and Django templates). wavival.dev and Lúmina W page go first. Done items
leave this file and get their section in [components.md](/docs/components.md).

## Contents

<!-- toc -->

- [Storybook review](#storybook-review)
- [Molecules](#molecules)
- [Templates and sections](#templates-and-sections)
- [Adoption](#adoption)

<!-- tocstop -->

## Storybook review

Component by component review of the stories, in alphabetical order (2026-12-09). Atoms and
molecules up to `AuthorCard` are reviewed; it continues from `AuthorCard`. Decided and pending:

- Inputs without an error state: add `invalid` with its `ErrorText` story to `Radio` and
  `ChoiceChip`, and `disabled` with `disabledReason` to `TagInput`. `Switch` and `Slider` stay
  without an error state.
- Button order: no two buttons of the same variant side by side in any card, module, form or
  dialog, one variant per button, from right to left; only footer, sidebar and navbar repeat a
  style. Fix `ActionBar` first, then check the rest.
- `danger` buttons only for signing out, deleting an account or deleting something important;
  dialogs that use it to cancel or for secondary actions switch to `secondary`, as
  `ApprovalItem` does.
- `CookieConsent`: center its buttons; the tertiary preferences link stays where it is.
- `Disclosure`: the `Usage` wrapper in the stories sets its title and description apart from the
  component; drop it so the story shows the component's own spacing.
- `ShareActions` and `SocialLinks`: decide whether both are needed.
- Merge `ResponsiveTabs` into `Tabs`, keeping the dropdown menu on mobile.
- `Agenda`: two columns on desktop, one on tablet and mobile; the time and date marker centered
  on its row.
- `ArticleHeader`: show the category as a `Tag`, as `ArticleCard` does.

The molecules listed in [components.md](/docs/components.md) are implemented. Interaction and
accessibility verification and review against the products that will use them are still in progress.

## Templates and sections

From a full review of Blog W, Lúmina W OS front and the Wavival OS plan (2026-12-09), plus the
earlier inventory of wavival.dev and Lúmina W page. Every phase is built: app screens, data,
workflow and charts, publishing and marketing sites
([components](/docs/components.md#data-and-workflow)). Pending: review against each product as
it adopts them.

Stays in each product: Blog W `CoverArt` (its generative covers), the OS 3D office and the OS
attention inbox, which compose w-ui pieces around product data.

## Adoption

- Public npm registry. `3.9.1`, the first release from CI with npm trusted publishing
  (OIDC), went out on 2026-12-08. Pending:
  - Repository visibility: if this repository goes private, the README and `repository`
    links break on npmjs.com, npm stops generating provenance, and Actions on private
    repositories is blocked by billing, so `release.yml` would stop releasing.
- Switch every consumer from GitHub Packages (`@lumina-w:registry=https://npm.pkg.github.com`
  and its token) to the public npm registry: wavival.dev, Lúmina W page, Blog W, Lúmina W
  OS front.
- Move each product onto w-ui, replacing its local components, in this order: wavival.dev,
  Lúmina W page, Blog W, Lúmina W OS front.
- Blog W does not depend on w-ui yet: about 30 local components repeat w-ui ones (navbar,
  footer, cards, rows, pagination, dialogs, select, toast, search, upload, icons, auth forms).
- Lúmina W OS front: remove the local `.mfa-code-form__row` style, the fixed `28rem` and `36rem`
  heights and the chat bubble drawn from raw tokens; merge the `Moves` copy in Finance.
- Replace each product loader with `PageLoader` (see the table in components.md).
- Publish the Storybook at `ui.luminaw.co`. `rules/repo-metadata.json` in
  engineering-standards already names it as this repository's website and repo-sync lists it
  as missing in its drift issue. Pending: a Vercel project serving `storybook-static`, and the
  DNS record in Cloudflare (the owner).
- Lúmina W OS Django templates (`os_ui/templates`): mirror the atoms and molecules with the
  w-ui classes and `styles.css`, so server pages and the React front look the same.
