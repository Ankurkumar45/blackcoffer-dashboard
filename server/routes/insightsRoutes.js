const express = require('express');
const router = express.Router();
const Insight = require('../models/Insight');

const { getInsights, getStats, getByTopic, getByRegion, getByCountry, getBySector, getByPestle, getByYear, getBySwot, getByFilters, getByCity } = require('../controllers/insightsControllers');

router.get('/', getInsights);
router.get('/stats', getStats);
router.get('/by-topic', getByTopic);
router.get('/by-region', getByRegion);
router.get('/by-country', getByCountry);
router.get('/by-sector', getBySector);
router.get('/by-pestle', getByPestle);
router.get('/by-year', getByYear);
router.get('/by-swot', getBySwot);
router.get('/filters', getByFilters);
router.get('/by-city', getByCity);

module.exports = router;