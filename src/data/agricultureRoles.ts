import { getAgricultureGroup } from './agricultureProfiles';

export interface WorkProfile {
  work: string;
  digital: string;
  constraints: string;
  skills: string;
}

const profiles: Record<string, WorkProfile> = {
  'agricultural-field-labourer': {
    work: 'Prepare fields, transplant seedlings, weed and harvest crops on seasonal or daily contracts.',
    digital: 'Work alerts and weather messages can help locate seasonal work and plan travel.',
    constraints: 'Work depends on local seasonality, physical stamina and access to mechanised alternatives.',
    skills: 'Safe tool handling, transplanting and crop-specific harvesting',
  },
  'tractor-farm-machinery-operator': {
    work: 'Operate tractors and implements for tillage, sowing and other field operations.',
    digital: 'Machine guidance and service logs can help plan passes and maintenance.',
    constraints: 'Field size, terrain, fuel costs and access to equipment shape utilisation.',
    skills: 'Implement calibration, safe operation and routine maintenance',
  },
  'dairy-farmer': {
    work: 'Feed and milk animals, monitor health and manage milk collection or sale.',
    digital: 'Milk records and herd alerts can flag changes in yield or feeding for review.',
    constraints: 'Daily animal care, fodder costs and access to chilling affect operations.',
    skills: 'Animal handling, hygiene, feed planning and health observation',
  },
  'poultry-farm-worker': {
    work: 'Manage feed, water, ventilation and flock hygiene, and handle birds or eggs.',
    digital: 'Environmental sensors can flag temperature changes for a worker to check.',
    constraints: 'Biosecurity, heat and feed costs require close on-site attention.',
    skills: 'Flock observation, sanitation and ventilation management',
  },
  'inland-marine-fisherman': {
    work: 'Prepare boats and gear, locate fishing grounds, handle catches and return to landing sites.',
    digital: 'Weather and marine advisories can support trip planning where available.',
    constraints: 'Weather, safety, seasonal restrictions and cold storage affect trips and sale quality.',
    skills: 'Boat safety, gear handling and catch preservation',
  },
  'forestry-plantation-worker': {
    work: 'Establish and tend tree stands or plantations, maintain access and monitor damage.',
    digital: 'Geotagged field records can help track survival and identify areas for inspection.',
    constraints: 'Remote terrain, seasonal access and local land-use rules shape field work.',
    skills: 'Planting, tree identification and field safety',
  },
  'mandi-apmc-commission-agent': {
    work: 'Connect growers and buyers, arrange auctions or sales and reconcile payments at markets.',
    digital: 'Digital price feeds and transaction records can support negotiation and reconciliation.',
    constraints: 'Local trading relationships, quality assessment and payment trust remain important.',
    skills: 'Produce grading, negotiation and market documentation',
  },
  'veterinary-paravet-assistant': {
    work: 'Support animal examination, maintain records and assist veterinarians with care.',
    digital: 'Animal health records and remote consultations can support follow-up under veterinary supervision.',
    constraints: 'Safe animal handling and access to veterinary supervision depend on local services.',
    skills: 'Animal restraint, hygiene, record keeping and referral',
  },
  'agri-tech-kisan-drone-specialist': {
    work: 'Plan permitted drone missions, collect field imagery and interpret findings with growers.',
    digital: 'Image analysis can flag patterns of crop stress for ground verification.',
    constraints: 'Flight permissions, weather, equipment costs and field validation affect deployment.',
    skills: 'Drone operation, geospatial interpretation and field scouting',
  },
};

export function getAgricultureOverview(id: string) {
  const group = getAgricultureGroup(id);
  return group?.summary ?? profiles[id]?.work;
}

export function getAgricultureWorkProfile(id: string) {
  return profiles[id];
}
