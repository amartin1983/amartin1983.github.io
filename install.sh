#!/bin/bash
# Installs the alert helper. Run in Google Cloud Shell, signed in as the project's owner.
P=nb-game-night; N=$(gcloud projects describe $P --format='value(projectNumber)'); SA=$N-compute@developer.gserviceaccount.com
echo "== services"; gcloud services enable cloudfunctions.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com run.googleapis.com eventarc.googleapis.com pubsub.googleapis.com cloudscheduler.googleapis.com iamcredentials.googleapis.com compute.googleapis.com firebasedatabase.googleapis.com --project $P || exit 1
gcloud iam service-accounts describe $SA --project $P --format='value(email)' || exit 1
echo "== roles"; gcloud projects get-iam-policy $P --flatten='bindings[].members' --filter="bindings.members:$SA" --format='value(bindings.role)'
# lets the helper sign the one-time pass that connects a Home Screen app (on itself only)
gcloud iam service-accounts add-iam-policy-binding $SA --project $P --member="serviceAccount:$SA" --role=roles/iam.serviceAccountTokenCreator >/dev/null && echo "token role ok"
echo "== install"; (cd functions && npm install --no-audit --no-fund 2>&1 | tail -2) && npx -y firebase-tools@16 deploy --only functions --project $P --force --non-interactive 2>&1 | tail -40
echo "== done"
