export function authorizeModification(req, res, next){
    if (!(req.user.role === "parent" || req.params.userId == req.user.id)){
        res.status(403).json({"error": "Access denied"});
        return
    }
    next();
}