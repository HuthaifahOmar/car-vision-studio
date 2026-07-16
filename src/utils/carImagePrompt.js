const SCENE_TEMPLATES = {
  citynight: ({ year, make, model, vehicleType }) =>
    `Photorealistic ${year} ${make} ${model} ${vehicleType} parked on a rain-slicked city street at night, neon reflections on the hood, cinematic bokeh lights, dramatic low angle shot, ultra HD automotive photography, 8k resolution`,

  desert: ({ year, make, model, vehicleType }) =>
    `Photorealistic ${year} ${make} ${model} ${vehicleType} speeding down an empty desert highway at golden hour, dust trail behind, sun flare, wide angle cinematic shot, automotive commercial photography, epic scale`,

  mountain: ({ year, make, model, vehicleType }) =>
    `Photorealistic ${year} ${make} ${model} ${vehicleType} on a winding mountain road at dawn, misty valleys below, dramatic moody sky, sharp focus, professional car magazine photography, National Geographic style`,

  racetrack: ({ year, make, model, vehicleType }) =>
    `Photorealistic ${year} ${make} ${model} ${vehicleType} on a racing circuit, motion blur on spinning wheels, tire smoke, dramatic panning shot, motorsport photography, intense aggressive atmosphere, F1 style`,

  showroom: ({ year, make, model, vehicleType }) =>
    `Photorealistic ${year} ${make} ${model} ${vehicleType} in a luxury showroom, perfect studio lighting, reflective polished floor, spotlights, clean white background, commercial automotive photography, ultra detailed, product shot`,
}

const FALLBACK = ({ year, make, model }) =>
  `Photorealistic ${year} ${make} ${model}, professional automotive photography, dramatic lighting, ultra HD, studio quality`

/**
 * Build a vivid AI image prompt for Pollinations.ai from real vehicle data.
 * The scene parameter controls the entire visual mood of the generated image.
 *
 * @param {object} params
 * @param {string} params.make
 * @param {string} params.model
 * @param {number|string} params.year
 * @param {string} params.vehicleType  e.g. "Sedan", "SUV", "Truck"
 * @param {string} params.scene        one of: citynight, desert, mountain, racetrack, showroom
 * @returns {string}
 */
export function buildCarImagePrompt({ make, model, year, vehicleType, scene }) {
  const templateFn = SCENE_TEMPLATES[scene] ?? FALLBACK
  return templateFn({ year, make, model, vehicleType: vehicleType ?? 'vehicle' })
}
