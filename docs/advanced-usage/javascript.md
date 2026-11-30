---
title: JavaScript
sidebar_position: 7
---

The package's TypeScript ships inside the Composer package and is imported as `@javaabu/mediapicker` through javaabu/manifest (no npm install). Blade pages get the prebuilt scripts automatically.

# Manifest assets

| Asset | Entry | |
| --- | --- | --- |
| `mediapicker::styles` | `css/mediapicker.css` | Every style. The Blade library pages require it |
| `mediapicker::picker` | `js/blade/picker.ts` | Mounts `[data-mediapicker-field]`; `window.Mediapicker.open()`, `.mount()`, `.field()` |
| `mediapicker::cropper` | `js/blade/cropper.ts` | Mounts `[data-mediapicker-cropper]` |
| `mediapicker::blocks` | `js/blocks/index.ts` | The editor blocks |

The scripts depend on `mediapicker::styles`, so the stylesheet loads once, before them, on any Blade page that needs one of them. To style your own markup with the `mp-*` classes, add `@manifestRequire('mediapicker::styles')` to the view. React code gets the stylesheet by importing `@javaabu/mediapicker` or `@javaabu/mediapicker/blocks`. Apps without Vite get all of these from the package's `dist`.

# Exports

```ts
import {
  // React
  MediaPicker, MediaPickerField, MediaLibraryDialog, MediaCropper, CropBeforeUpload,
  MediaPreview, Picture, StencilMediaPicker, MediapickerProvider, usePickerConfig, useLibrary, Icon,
  // framework-free
  openMediaPicker, PickerField, mountPickerFields, pickerField, CropperWidget, mountCroppers,
  // API
  createLibraryClient, LibraryError, csrfHeaders, translator,
} from "@javaabu/mediapicker"

import { image, gallery, file, mediaVideo, ImageRender, GalleryRender } from "@javaabu/mediapicker/blocks"
```

Types: `MediaItem`, `Crop`, `CropPreset`, `ImageData`, `Strings`, `PickerConfig`, and the page props (`MediaIndexProps`, …).

# The picker dialog without a framework

```ts
import { openMediaPicker } from "@javaabu/mediapicker"

const chosen = await openMediaPicker({
  url: "/admin/media",
  type: "image",          // or ["image", "video"]
  multiple: true,
  selected: current,      // MediaItem[] that start selected
  upload: true,
  strings,                // from Mediapicker::pickerConfig()['strings']
})
// MediaItem[], or null when cancelled
```

It's a native `<dialog>`: focus stays inside, Escape cancels, items are toggle buttons with `aria-pressed`, and the selection count is announced.

# npm packages the app needs

Blade apps need only what the Blade scripts import: `cropperjs` (cropper) and `@tiptap/core` (blocks), besides `vite` and `laravel-vite-plugin` when they build with Vite. The package declares these for its assets.

The React components and Inertia pages also import `@javaabu/forms`, `@javaabu/onu` (`MediaLister`, and `ImageCropper` from `@javaabu/onu/media`, which loads `react-easy-crop`, `signature_pad`, `media-chrome`, `yet-another-react-lightbox` and `uqr`), `react`, `react-dom` and `@inertiajs/react`. The package declares these for pages (`npm(..., for: 'pages')`), so `php artisan manifest:check` asks for them only when the app's `package.json` has an Inertia adapter. An app that imports the React components without Inertia runs `php artisan manifest:check --scope=assets --scope=pages`.

Run `php artisan manifest:check` to list what's missing.
