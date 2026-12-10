"""Zip the contents of dist/ into site.zip, with index.html at the top level."""
import os
import zipfile

with zipfile.ZipFile('site.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
    for folder, _, files in os.walk('dist'):
        for name in files:
            path = os.path.join(folder, name)
            archive.write(path, os.path.relpath(path, 'dist').replace(os.sep, '/'))

print('Created site.zip')
