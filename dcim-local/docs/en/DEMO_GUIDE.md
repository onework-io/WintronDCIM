# DCIM, EMS & GenAI — English demonstration guide

## Project introduction

This platform brings a 3D digital twin, asset operations, energy management and an operations assistant into one workspace. Its scope is the fourth-floor data center: 11 racks in Zone A and 22 racks in Zone B. Operators can move from a spatial overview to equipment readings, investigate alarms, assign work, evaluate maintenance impact and review energy performance.

## 1. Room overview and the digital twin

Start with the room overview. Explain the facility power, PUE, inlet temperature, rack utilization and active-alarm indicators. Rotate and zoom the 3D scene, isolate a zone, then demonstrate full structure, rooms-only and transparent exterior views. Hover over a rack to inspect installed equipment and click it to open the detailed configuration. Show cold-aisle containment, busways and overhead connectivity.

## 2. Rack configuration and asset information

Open Rack configuration and select 4F-B-07. Switch between the interactive 3D rack and the 2D rack-unit layout. Open the door, show equipment annotations and inspect a server, switch or storage device. Explain asset identity, rack position, height, rated power, connectivity, ownership and lifecycle dates. The layout checks prevent overlapping or out-of-range rack-unit placements.

## 3. Live monitoring and environment

Open System monitoring to select a system and sensor tag. Locate the selected sensor in 3D and inspect its reading, quality and update time. Continue to Environment to compare temperature, humidity, CO₂ and particulate trends. Change the time window, inspect points on the chart, toggle zones, pause updates and export data. Demonstrate leak detection and locate the affected rack. Distinguish stale or missing readings from normal equipment status.

## 4. Alarm response and work orders

Use Alarm overview to show the pulsing red rack highlight and locate the affected equipment. Open Alarm lifecycle to explain acknowledgment, signal recovery, resolution notes and closure. Configure a threshold rule and review its trigger and recovery timing. Convert an alarm to a work order, choose an assignee and reviewer, and demonstrate the board columns: Assigned, In progress, Awaiting review and Closed. Record work, submit it for review and accept or return it. Show SLA deadlines, escalation history and notifications. Work-order closure remains separate from the equipment alarm signal.

## 5. Topology and service impact

Open Power & network topology. Follow icon-based links from UPS units and core switches to PDUs, ToR switches and assets. Select a source to preview an unavailable path, then show equipment mapping and physical ports. Compare saved configuration versions before restoration. In Service dependencies, review the assets and racks supporting a business service. Alternative configured paths are evidence of a connection, not proof of sufficient redundancy.

## 6. Maintenance planning

Select racks in Maintenance impact preview, switch to the whole-room 3D view and review highlighted scope. Inspect affected assets and services, set a maintenance window and check conflicts. Compare two plans or inspect the weekly calendar. Create a maintenance work order and demonstrate approval before execution, reassignment and rescheduling. The order retains the asset and service snapshot captured at creation.

## 7. Capacity, placement and installation

Open Capacity planning. Enter equipment count, rack-unit height, rated power, weight and connector requirements. Choose a placement strategy and cooling/power assumptions. Analyze recommendations and review excluded racks and resource conflicts. Reserve resources when creating an installation work order. At acceptance, the system rechecks capacity before creating the installed assets.

## 8. Inspections and lifecycle management

Create an inspection from a template, assign an inspector and record checklist results. Add evidence photos, complete the task and convert abnormal findings into a work order. Show recurring schedules and filtered inspection reports. Review warranty expiry, planned replacements and the asset maintenance history. Use Organization to inspect ownership and preview a bulk department transfer.

## 9. EMS and energy performance

Open Energy management to explain live power-ratio PUE and period energy-weighted PUE. Show temperature and power heatmaps, targets and high-value rankings. In Energy history, compare months and zones, review facility/IT/cooling energy, and generate a monthly analysis. Explain the EnB baseline and EnPI improvement target, then inspect time-of-use charges and cost allocation. Estimates and normalized differences must be distinguished from verified savings and utility bills.

## 10. GenAI operations conversation

Open GenAI decisions. Start a new conversation and ask:

- “Which work orders in Zone B are overdue?”
- “Show water leak sensors.”
- “Zone B racks above 28°C.”
- “Top 5 racks by power.”
- “Current 4F PUE and recommendations.”
- “Last month's Zone B energy analysis.”

Show the result tables, scope, timestamps, recommended actions and links back to records or 3D locations. Follow-up questions retain the selected scope unless a new zone or rack is specified. Export the conversation as an English text file.

## 11. HVAC demand-management workflow

Create a normal demand event. Ask “Why is demand above the limit?” and “How much can load shedding save?” Explain the source snapshot, adjustable cooling units and retained baseline cooling. Run the condition checks, review the plan, explicitly confirm it and execute load shedding. Advance the scenario to observe demand reduction, then restore one unit at a time. Review command feedback and download the event report. Repeat with high-temperature, offline-device or command-failure scenarios to demonstrate blocking and rollback. Input-power proxies are workflow assumptions, not validated physical cooling capacity.

## 12. Administration and closing

Show users, roles, security logs and filtered exports. Switch between English and Traditional Chinese while retaining the current workspace, then demonstrate the four visual themes and collapsible navigation. Close by connecting the main workflow: visualize the room, identify a condition, trace affected assets, assign and verify work, and review operational and energy outcomes.

## Recording preparation

Open the public link with `?lang=en`, choose a consistent theme and use a fresh browser context for a repeatable demonstration. Record at 1920 × 1080 or above. Keep the selected rack, scenario and reporting period visible when explaining results. Use the English UI labels above for narration and slide captions. This guide describes the current demonstration workflows; it does not claim live integrations, autonomous equipment control or a connected language model.
