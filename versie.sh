#!/bin/sh
# Voor elke publicatie draaien: nieuw versienummer, zodat browsers geen oude en nieuwe bestanden mengen.
cd "$(dirname "$0")" && V=$(date +%Y%m%d%H%M) && perl -pi -e 's/((?:src|href)="(?!https?:)[^"?]+\.(?:js|css))(?:\?v=\d+)?"/$1?v='"$V"'"/g; s/(from \x27\.\/opslag\.js)(?:\?v=\d+)?\x27/$1?v='"$V"'\x27/' index.html 404.html project/index.html snake/index.html admin/index.html admin/admin.js
