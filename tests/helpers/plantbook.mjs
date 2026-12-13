// What the Open Plantbook integration puts in Home Assistant for one species. The numbers match the
// pothos entry the card used to bundle, so assertions about OK, LOW and HIGH keep their meaning.
export const POTHOS = {
  pid: "epipremnum aureum",
  display_pid: "Epipremnum aureum",
  min_soil_moist: 15,
  max_soil_moist: 60,
  min_temp: 10,
  max_temp: 32,
  min_light_lux: 500,
  max_light_lux: 12000,
  min_soil_ec: 350,
  max_soil_ec: 2000,
};

export const plantbookState = (data = POTHOS) => ({ state: data.display_pid, attributes: { ...data } });

/** The entity the integration creates for pothos, ready to merge into hass.states. */
export const PLANTBOOK_STATES = { "openplantbook.epipremnum_aureum": plantbookState() };
