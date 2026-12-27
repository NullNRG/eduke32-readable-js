"""Coalesce identical inline ClockTicks factories before import-map emission."""
import re


def unify_clock_ticks(modules):
    pattern = re.compile(r'^export function ClockTicks\(\) \{.*?^\}$', re.M | re.S)
    factories = {key: pattern.search(body) for key, body in modules.items()
                 if 'export function ClockTicks() {' in body}
    if len(factories) < 2:
        return
    owner, = [key for key in factories if key.endswith('/build/src/osd.cpp.mjs')]
    original = factories[owner].group()
    if any(match is None or match.group() != original for match in factories.values()):
        raise ValueError('Divergent ClockTicks definitions in browser build')
    # Re-export the same factory to preserve existing consumers and instanceof.
    for key in factories:
        if key != owner:
            modules[key] = modules[key].replace(original,
                f'import {{ ClockTicks }} from "{owner}";\nexport {{ ClockTicks }};')
