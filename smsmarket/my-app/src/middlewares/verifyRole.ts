const verifyRole = (role: 'admin' | 'user') => {
    if (role !== 'admin') return false
    return true;
}
export default verifyRole;