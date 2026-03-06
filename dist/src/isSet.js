export default function (a, b, c) {
    for (let i = 0; i < 4; i++) {
        if ((a[i] + b[i] + c[i]) % 3 !== 0) {
            return false;
        }
    }
    return true;
}
