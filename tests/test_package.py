import hashlib
import json
import os
from pathlib import Path
import sys
import unittest
import zipfile


ROOT = Path(__file__).resolve().parents[1]
sdk = os.environ.get("KS_PLUGIN_SDK")
if not sdk:
    raise SystemExit("Set KS_PLUGIN_SDK to the Kiosk Satellite plugin SDK checkout")
sys.path.insert(0, str(Path(sdk) / "tools"))
from community_plugins import validate_manifest, validate_package


class PackageTest(unittest.TestCase):
    def test_built_package_matches_valid_manifest(self):
        manifest = json.loads((ROOT / "kiosk-satellite-plugin.json").read_text(encoding="utf-8"))
        path = ROOT / "dist" / f"{manifest['id']}-{manifest['version']}.zip"
        data = path.read_bytes()
        validate_manifest(manifest)
        validate_package(data, manifest)
        with zipfile.ZipFile(path) as archive:
            self.assertIsNone(archive.testzip())
        expected = path.with_suffix(".zip.sha256").read_text(encoding="utf-8").split()[0]
        self.assertEqual(hashlib.sha256(data).hexdigest(), expected)

    def test_paired_and_legacy_settings_and_shared_states(self):
        manifest = json.loads((ROOT / "kiosk-satellite-plugin.json").read_text(encoding="utf-8"))
        cards_by_key = {card["key"]: card for card in manifest["dashboard"]["cards"]}
        paired = cards_by_key["leak"]
        legacy = cards_by_key["leak-status"]
        settings = {s["key"]: s for s in paired["settings"]}
        rows = settings["sensors"]
        self.assertEqual(rows["type"], "list")
        self.assertEqual(rows["maxItems"], 16)
        fields = {field["key"]: field for field in rows["fields"]}
        self.assertTrue(fields["name"]["required"])
        self.assertTrue(fields["entity"]["required"])
        self.assertFalse(fields["battery"].get("required", False))
        self.assertEqual(fields["entity"]["domains"], ["binary_sensor"])
        self.assertEqual(fields["battery"]["domains"], ["sensor"])
        self.assertEqual(settings["battery_threshold"]["default"], 20)
        legacy_settings = {s["key"]: s for s in legacy["settings"]}
        entities = legacy_settings["entities"]
        self.assertEqual(entities["type"], "entities")
        self.assertEqual(entities["domains"], ["binary_sensor"])
        self.assertEqual(legacy_settings["batteries"]["type"], "list")
        self.assertEqual(paired["template"], legacy["template"])
        self.assertEqual(paired["popup"]["template"], legacy["popup"]["template"])
        cards = ROOT / "assets" / "cards"
        summary = json.loads((cards / "leak-status.json").read_text(encoding="utf-8"))
        popup = json.loads((cards / "leak-details.json").read_text(encoding="utf-8"))
        for key in ("sensors", "batteries", "threshold", "threshold_valid",
                    "mapping_errors", "duplicate_sensors", "wet", "warning", "healthy"):
            self.assertEqual(summary["let"][key], popup["let"][key])
        self.assertNotIn("anim.", json.dumps(summary))
        self.assertNotIn("anim.", json.dumps(popup))


if __name__ == "__main__":
    unittest.main()
