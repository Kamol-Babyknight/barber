# Changes: Make entire catalog cards clickable

- Updated `src/entities/catalog/ui/CatalogCard.tsx`:
  - Now the **whole card** is clickable — `onClick={go}` is attached to the outer container.
  - Added `role="link"` and `tabIndex={0}` for keyboard accessibility.
  - Added `onKeyDown` handler (Enter/Space) to open `/venue/:id`.
  - Cursor style updated to `cursor-pointer` on the card container.

- No new dependencies. Navigation continues to use hash (`#/venue/:id`), matching your current lightweight router in `src/app/App.tsx`.

## Run
```bash
npm install
npm run dev
# open http://localhost:5173
```
