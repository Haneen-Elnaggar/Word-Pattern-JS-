var wordPattern = function(pattern, s) {
    const map1= new Map();
    const map2= new Map(); 
    const arr = s.split(' ');

    if(pattern.length !== arr.length) return false;

    for(var i=0; i<pattern.length; ++i){
        const c1=pattern[i];
        const c2=arr[i];

        if(map1.has(c1) && map1.get(c1) !== c2) return false
        if(map2.has(c2) && map2.get(c2) !== c1) return false

        map1.set(c1,c2);
        map2.set(c2,c1);

    }   

    return true;
};
