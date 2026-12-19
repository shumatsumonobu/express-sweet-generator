module.exports = {
  enabled: true,
  resolve_middleware: (req, multer) => {
    // req.baseUrl is the URL of the route file (routes/profile/avatar.js);
    // req.path is the path inside it, which is '/' for every route file's root.
    if (req.baseUrl === '/profile/avatar' && req.method === 'POST') {
      const upload = multer({storage: multer.memoryStorage()});
      return upload.single('avatar');
    }
    return null;
  },
};
