"""Prints the stage test user from Windows Credential Manager as JSON.

    python scripts/clips/credential.py [target]      default target: trasio-stage-test

Store the user once as a generic credential (Control Panel › Credential
Manager › Windows Credentials › Add a generic credential, or):

    cmdkey /generic:trasio-stage-test /user:<login name> /pass

Uses the keyring library (pip install keyring). The output is read by
sign-in.mjs; do not print it anywhere else.
"""
import json
import sys

import keyring

target = sys.argv[1] if len(sys.argv) > 1 else 'trasio-stage-test'
cred = keyring.get_credential(target, None)
if cred is None or not cred.username or not cred.password:
    sys.exit(f'No generic credential "{target}" in Windows Credential Manager.')
print(json.dumps({'user': cred.username, 'password': cred.password}))
