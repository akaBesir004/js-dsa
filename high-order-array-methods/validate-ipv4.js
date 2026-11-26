function validateIPv4(ip) {
    const octets = ip.split('.');

    if (octets.length !== 4) {
        return false;
    }

    for (let octet of octets) {
        if (!/^\d+$/.test(octet)) {
            return false;
        }   
    }

    for (let octet of octets) {
        const num = parseInt(octet, 10);
        if (num < 0 || num > 255) {
            return false;
        }
    }

    return true;
}

console.log(validateIPv4("122.164.23.21")); // true
console.log(validateIPv4("256.100.50.25")); // false