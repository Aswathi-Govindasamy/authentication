// @desc Get current user profile (from token)
// @route GET /api/users/me
// @access Private
export const getMe = (req, res) => {
if (!req.user) return res.status(404).json({ message: "User not found" });
res.json({ user: req.user });
};