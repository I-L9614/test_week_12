export function getByCityOrCountry(data,cityOrCountry) {
    const res =  data.filter( t => t.city === cityOrCountry || t.country === cityOrCountry)
    return res
}

