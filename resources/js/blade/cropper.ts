/**
 * The Blade entry for the cropper on the media edit page: mounts every
 * `[data-mediapicker-cropper]`. Its stylesheet is the `mediapicker::styles` asset, which
 * this one depends on.
 */
import { mountCroppers } from "../cropper/cropper"
import { onReady, watch } from "./mount"

onReady(() => {
  mountCroppers()
  watch(() => mountCroppers())
})
