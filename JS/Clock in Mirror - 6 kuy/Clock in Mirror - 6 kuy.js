function WhatIsTheTime(timeInMirror)
{
    const [h, m] = timeInMirror.split(':').map(Number);

    let rh = 12 - h;
    let rm = 60 - m;

    if (rm === 60) rm = 0;
else rh -= 1;            // borrow one hour

if (rh <= 0) rh += 12;   // 0 -> 12, -1 -> 11   

    return String(rh).padStart(2, '0') + ':' + String(rm).padStart(2, '0');
}
module.exports = WhatIsTheTime;