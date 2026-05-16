const Insight = require('../models/Insight');

// Build query from filter params
function buildQuery(query) {
    const filter = {};
    if (query.end_year) filter.end_year = query.end_year;
    if (query.topic) filter.topic = query.topic;
    if (query.sector) filter.sector = query.sector;
    if (query.region) filter.region = query.region;
    if (query.pestle) filter.pestle = query.pestle;
    if (query.source) filter.source = query.source;
    if (query.country) filter.country = query.country;
    if (query.city) filter.city = query.city;

    if (query.swot) {
        filter.$or = [
            { swot: query.swot },
            { swot: { $regex: new RegExp(`^${query.swot}$`, 'i') } }
        ];
    }

    return filter;
}

exports.getInsights = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 50;
        const skip = (page - 1) * limit;

        const [data, total] = await Promise.all([
            Insight.find(filter).skip(skip).limit(limit).lean(),
            Insight.countDocuments(filter)
        ]);

        res.json({ total, page, limit, data });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getStats = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const stats = await Insight.aggregate([
            { $match: filter },
            {
                $group: {
                    _id: null,
                    count: { $sum: 1 },
                    avgIntensity: { $avg: '$intensity' },
                    avgLikelihood: { $avg: '$likelihood' },
                    avgRelevance: { $avg: '$relevance' },
                    maxIntensity: { $max: '$intensity' },
                    uniqueCountries: { $addToSet: '$country' },
                    uniqueTopics: { $addToSet: '$topic' }
                }
            }
        ]);
        const s = stats[0] || {};
        res.json({
            count: s.count || 0,
            avgIntensity: +(s.avgIntensity || 0).toFixed(2),
            avgLikelihood: +(s.avgLikelihood || 0).toFixed(2),
            avgRelevance: +(s.avgRelevance || 0).toFixed(2),
            maxIntensity: s.maxIntensity || 0,
            uniqueCountries: (s.uniqueCountries || []).filter(Boolean).length,
            uniqueTopics: (s.uniqueTopics || []).filter(Boolean).length,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getByTopic = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const data = await Insight.aggregate([
            { $match: filter },
            { $group: { _id: '$topic', count: { $sum: 1 }, avgIntensity: { $avg: '$intensity' }, avgLikelihood: { $avg: '$likelihood' }, avgRelevance: { $avg: '$relevance' } } },
            { $match: { _id: { $ne: '' } } },
            { $sort: { count: -1 } },
            { $limit: 15 }
        ]);
        res.json(data.map(d => ({ topic: d._id, count: d.count, avgIntensity: +d.avgIntensity.toFixed(2), avgLikelihood: +d.avgLikelihood.toFixed(2), avgRelevance: +d.avgRelevance.toFixed(2) })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getByRegion = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const data = await Insight.aggregate([
            { $match: filter },
            { $group: { _id: '$region', count: { $sum: 1 }, avgIntensity: { $avg: '$intensity' } } },
            { $match: { _id: { $ne: '' } } },
            { $sort: { count: -1 } }
        ]);
        res.json(data.map(d => ({ region: d._id, count: d.count, avgIntensity: +d.avgIntensity.toFixed(2) })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getByCountry = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const data = await Insight.aggregate([
            { $match: filter },
            { $group: { _id: '$country', count: { $sum: 1 }, avgIntensity: { $avg: '$intensity' } } },
            { $match: { _id: { $ne: '' } } },
            { $sort: { count: -1 } },
            { $limit: 15 }
        ]);
        res.json(data.map(d => ({ country: d._id, count: d.count, avgIntensity: +d.avgIntensity.toFixed(2) })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getBySector = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const data = await Insight.aggregate([
            { $match: filter },
            { $group: { _id: '$sector', count: { $sum: 1 }, avgIntensity: { $avg: '$intensity' } } },
            { $match: { _id: { $ne: '' } } },
            { $sort: { count: -1 } }
        ]);
        res.json(data.map(d => ({ sector: d._id, count: d.count, avgIntensity: +d.avgIntensity.toFixed(2) })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getByPestle = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const data = await Insight.aggregate([
            { $match: filter },
            { $group: { _id: '$pestle', count: { $sum: 1 } } },
            { $match: { _id: { $ne: '' } } },
            { $sort: { count: -1 } }
        ]);
        res.json(data.map(d => ({ pestle: d._id, count: d.count })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getByYear = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const data = await Insight.aggregate([
            { $match: filter },
            { $group: { _id: '$end_year', count: { $sum: 1 }, avgIntensity: { $avg: '$intensity' }, avgLikelihood: { $avg: '$likelihood' }, avgRelevance: { $avg: '$relevance' } } },
            { $match: { _id: { $ne: '' } } },
            { $sort: { _id: 1 } }
        ]);
        res.json(data.map(d => ({ year: d._id, count: d.count, avgIntensity: +d.avgIntensity.toFixed(2), avgLikelihood: +d.avgLikelihood.toFixed(2), avgRelevance: +d.avgRelevance.toFixed(2) })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getBySwot = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const data = await Insight.aggregate([
            { $match: filter },
            // Exclude records with empty or null swot from the chart entirely
            { $match: { swot: { $nin: ['', null] } } },
            { $group: { _id: '$swot', count: { $sum: 1 } } },
            { $sort: { count: -1 } }
        ]);
        res.json(data.map(d => ({ swot: d._id, count: d.count })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getByFilters = async (req, res) => {
    try {
        const regularFields = ['end_year', 'topic', 'sector', 'region', 'pestle', 'source', 'country', 'city'];

        const regularResults = await Promise.all(
            regularFields.map(f => Insight.distinct(f).then(vals => [f, vals.filter(Boolean).sort()]))
        );

        // SWOT: aggregate to find all non-empty values actually stored in the DB
        const swotAgg = await Insight.aggregate([
            { $match: { swot: { $ne: '', $ne: null, $exists: true } } },
            { $group: { _id: '$swot' } },
            { $sort: { _id: 1 } }
        ]);
        const swotValues = swotAgg.map(d => d._id).filter(Boolean);

        // If DB has no populated swot values (common in this dataset),
        // expose the known canonical SWOT options so the filter still works
        const SWOT_DEFAULTS = ['Strength', 'Weakness', 'Opportunity', 'Threat'];
        const finalSwot = swotValues.length > 0 ? swotValues : SWOT_DEFAULTS;

        res.json({
            ...Object.fromEntries(regularResults),
            swot: finalSwot,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

exports.getByCity = async (req, res) => {
    try {
        const filter = buildQuery(req.query);
        const data = await Insight.aggregate([
            { $match: filter },
            { $match: { city: { $nin: ['', null] } } },
            {
                $group: {
                    _id: '$city',
                    count: { $sum: 1 },
                    avgIntensity: { $avg: '$intensity' },
                    avgLikelihood: { $avg: '$likelihood' },
                    avgRelevance: { $avg: '$relevance' }
                }
            },
            { $sort: { count: -1 } },
            { $limit: 15 }
        ]);
        res.json(data.map(d => ({
            city: d._id,
            count: d.count,
            avgIntensity: +d.avgIntensity.toFixed(2),
            avgLikelihood: +d.avgLikelihood.toFixed(2),
            avgRelevance: +d.avgRelevance.toFixed(2),
        })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}