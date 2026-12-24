const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Sirf admin ke liye' });
  }
  next();
};

module.exports = adminOnly;