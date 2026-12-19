/** The longest side, in pixels, of a photo after it has been prepared. */
const MAX_DIMENSION = 2048
const JPEG_QUALITY = 0.85
/** The `checks` bucket's maximumFileSize in appwrite.config.json. */
export const MAX_PHOTO_BYTES = 8 * 1024 * 1024
/** Formats every browser can show, so an original can be uploaded as-is. */
const WEB_SAFE_TYPES = ["image/jpeg", "image/png", "image/webp"]

export class PhotoNotReadableError extends Error {
  constructor(fileName: string) {
    super(`Could not read photo ${fileName}`)
    this.name = "PhotoNotReadableError"
  }
}

function toJpegName(fileName: string) {
  const baseName = fileName.replace(/\.[^.]+$/, "") || "billede"
  return `${baseName}.jpg`
}

/**
 * Prepares a photo from the camera or gallery for upload. It is scaled down to
 * at most 2048 px on its longest side, turned upright from its EXIF orientation
 * and re-encoded as JPEG. Phone photos then upload quickly over a weak
 * connection, stay well under the bucket's size limit, and show in every
 * browser (HEIC from an iPhone, for example, doesn't show in Chrome).
 * Re-encoding drops the EXIF data; the check's position is stored separately.
 *
 * If the browser can't decode the photo, the original is used when it is a
 * web-safe format within the size limit; otherwise PhotoNotReadableError is thrown.
 */
export async function preparePhoto(file: File): Promise<File> {
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" })
  } catch {
    if (WEB_SAFE_TYPES.includes(file.type) && file.size <= MAX_PHOTO_BYTES) return file
    throw new PhotoNotReadableError(file.name)
  }

  try {
    const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height))
    const width = Math.round(bitmap.width * scale)
    const height = Math.round(bitmap.height * scale)

    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext("2d")
    if (!context) throw new PhotoNotReadableError(file.name)
    // JPEG has no transparency; give transparent PNGs a white background
    // instead of black.
    context.fillStyle = "#ffffff"
    context.fillRect(0, 0, width, height)
    context.drawImage(bitmap, 0, 0, width, height)

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", JPEG_QUALITY),
    )
    if (!blob) throw new PhotoNotReadableError(file.name)

    return new File([blob], toJpegName(file.name), {
      type: "image/jpeg",
      lastModified: file.lastModified,
    })
  } finally {
    bitmap.close()
  }
}
