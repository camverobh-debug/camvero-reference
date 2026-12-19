# CAMVERO Reference plugins

The `course/index.html` file in each plugin is the built course (`dist/CAMVERO-Reference.html`). It is left out of the repository and is copied in at packaging time.

## DaVinci Resolve Studio (Workflow Integration)
1. Copy `davinci/com.camvero.reference` to `C:\ProgramData\Blackmagic Design\DaVinci Resolve\Support\Workflow Integration Plugins\`.
2. Add `course/index.html`, and copy `WorkflowIntegration.node` from Resolve's `Support\Developer\Workflow Integrations\Examples\SamplePlugin`.
3. Restart Resolve, then open Workspace > Workflow Integrations > CAMVERO Reference.

## Premiere Pro (UXP)
1. Add `course/index.html` to `premiere/src`.
2. Zip the contents of `premiere/src` into a `.ccx` file.
3. Double-click the `.ccx` file to install it through Creative Cloud.
4. In Premiere, open Window > UXP Plugins > CAMVERO Reference.
