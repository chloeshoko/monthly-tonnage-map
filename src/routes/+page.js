import tonnageData from '$lib/data/tonnage.json';
import communityDistricts from '$lib/data/community-districts.json';

export function load() {
  // Build join key: borough_id * 100 + district number
  // e.g. Bronx (2) district 01 → 201
  const districtTotals = tonnageData.reduce((acc, record) => {
    const key = parseInt(record.borough_id) * 100 + parseInt(record.communitydistrict);
    acc[key] = (acc[key] || 0) + parseFloat(record.refusetonscollected || 0);
    return acc;
  }, {});

  const enrichedGeoJSON = {
    ...communityDistricts,
    features: communityDistricts.features.map(f => ({
      ...f,
      properties: {
        ...f.properties,
        totalRefuseTons: districtTotals[parseInt(f.properties.boro_cd)] || 0,
      }
    }))
  };

  // Debug: check the join is working
  console.log(enrichedGeoJSON.features[0].properties);
  console.log('District totals sample:', districtTotals);

  return {
    showHeader: true,
    showFooter: true,
    tonnageData,
    communityDistricts: enrichedGeoJSON,
  };
}