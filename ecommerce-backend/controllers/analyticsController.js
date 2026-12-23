const Product = require('../models/product');
const rules = require('../data/rules.json');

const getRecommendations = async (req, res) => {
  try {
    
    const ids = (req.query.productIds || '').split(',').filter(Boolean);

    let recommendedIds = [];

    if (ids.length > 0) {
      const matched = rules.filter(r => r.premise.every(p => ids.includes(p)));

      const scores = {};
      matched.forEach(r => {
        r.conclusion.forEach(c => {
          if (!ids.includes(c)) {
            scores[c] = Math.max(scores[c] || 0, r.confidence);
          }
        });
      });

      recommendedIds = Object.entries(scores)
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => id);
    }

    let products = recommendedIds.length
      ? await Product.find({ _id: { $in: recommendedIds } })
      : [];

  
    products = recommendedIds
      .map(id => products.find(p => p._id.toString() === id))
      .filter(Boolean);

    if (products.length === 0) {
      products = await Product.find({ _id: { $nin: ids } }).limit(4);
    }

    res.status(200).json({
      success: true,
      message: 'Recommended products fetched successfully',
      recommendations: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recommendations',
      error: error.message
    });
  }
};

module.exports = { getRecommendations };