const fs = require('fs');
const path = require('path');

const manifestPath = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(manifestPath)) {
  console.error('AndroidManifest.xml not found at:', manifestPath);
  process.exit(1);
}

let xml = fs.readFileSync(manifestPath, 'utf8');

const permissions = [
  '<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />',
  '<uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" />',
  '<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />',
  '<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />',
  '<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" android:maxSdkVersion="29" />'
];

for (const perm of permissions) {
  const match = perm.match(/android:name="([^"]+)"/);
  const permName = match ? match[1] : '';
  if (permName && !xml.includes(permName)) {
    xml = xml.replace('</manifest>', `    ${perm}\n</manifest>`);
  }
}

if (!xml.includes('android:requestLegacyExternalStorage')) {
  xml = xml.replace('<application', '<application\n        android:requestLegacyExternalStorage="true"');
}

fs.writeFileSync(manifestPath, xml, 'utf8');
console.log('Patched AndroidManifest.xml with local storage and notification permissions.');
