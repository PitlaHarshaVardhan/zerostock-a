const inventoryData = require('../data/inventory.json');

/**
 * Get inventory items based on search filters.
 *
 * Query Params:
 * - q: partial text match (name or description), case-insensitive
 * - category: exact match for category name
 * - minPrice: minimum numeric price
 * - maxPrice: maximum numeric price
 */
exports.searchInventory = (req, res, next) => {
  try {
    const { q, category, minPrice, maxPrice } = req.query;

    let results = [...inventoryData];

    // Validate price range if both are provided
    if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid price range. minPrice cannot be greater than maxPrice.'
      });
    }

    // 1. Text Search Filter (q)
    if (q) {
      const searchTerm = q.toLowerCase();
      results = results.filter(item => 
        item.name.toLowerCase().includes(searchTerm) || 
        item.description.toLowerCase().includes(searchTerm)
      );
    }

    // 2. Category Filter
    if (category) {
      // Assuming exact match but case-insensitive
      const searchCategory = category.toLowerCase();
      results = results.filter(item => 
        item.category.toLowerCase() === searchCategory
      );
    }

    // 3. Minimum Price Filter
    if (minPrice) {
      const min = Number(minPrice);
      if (!isNaN(min)) {
        results = results.filter(item => item.price >= min);
      }
    }

    // 4. Maximum Price Filter
    if (maxPrice) {
      const max = Number(maxPrice);
      if (!isNaN(max)) {
        results = results.filter(item => item.price <= max);
      }
    }

    res.status(200).json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    next(error);
  }
};
