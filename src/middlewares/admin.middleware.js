export default function adminMiddleware(req, res, next) {
  if (req.userRole !== "ADMIN") {
    return res.status(401).json("ACESSO NEGADO! SOMENTE ADMINISTRADORES.");
  }
  return next();
}
