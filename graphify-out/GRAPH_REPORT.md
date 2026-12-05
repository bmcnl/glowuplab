# Graph Report - glowuplab  (2026-12-05)

## Corpus Check
- 150 files · ~278,125 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .cmd 1, .example 1)

## Summary
- 1778 nodes · 4108 edges · 99 communities (87 shown, 12 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `72a0ba9b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- live-browser.js
- resumeSession
- ProfileModal.tsx
- modern-screenshot.umd.js
- WorkoutStore.tsx
- el
- setLiveState
- captureElementToBlob
- package.json
- renderDesignVisual
- Icon
- connectSSE
- initPageChat
- applyEditing
- Components
- App.tsx
- initGlobalBar
- live.md
- HomePage.tsx
- updatePendingCounter
- AppShell.tsx
- Responsive Design
- impeccable/SKILL.md
- createLiveBrowserDomHelpers
- animate.md
- onboard.md
- new-work.md
- lucide-react
- Impeccable Asset Producer
- The Toolkit
- createLiveBrowserSessionState
- PlanningPage.tsx
- compilerOptions
- ExercisesPage.tsx
- actOnAgentTarget
- compilerOptions
- Generate Report
- audit.native.md
- Handle `generate`
- mountSvelteComponentVariant
- new-work-world.md
- New visual work
- optimize.md
- scheduleAcceptCleanup
- critique.md
- Scan mode (approach C: auto-extract, then confirm descriptive language)
- Simplify the Design
- Hardening Dimensions
- Product
- clarify.md
- Generate Combined Critique Report
- Nielsen's 10 Heuristics
- document.md
- polish.md
- quieter.md
- Cognitive Load Assessment
- Init flow
- Common Cognitive Load Violations
- doctor.md
- iOS platform
- Operate mode depth (and Read notes)
- Shape
- typeset.md
- syncEditBadgeHitProxies
- adapt.native.md
- Android platform
- colorize.md
- Persona-Based Design Testing
- Extract Flow
- Impeccable Finish Reviewer
- Impeccable Manual Edit Applier
- Frontend Design
- Impeccable Finish Reviewer
- Impeccable Manual Edit Applier
- live-browser-ignores.js
- Glow Up Lab
- Impeccable Motion Reviewer
- interface
- interface
- bolder.md
- scopeCssBlock
- .oxlintrc.json
- Impeccable Documenter
- Impeccable Documenter
- Visualize: Direction Comps & Asset Production
- interface
- Scoring the report
- tsconfig.json
- CLAUDE.md
- .claude/CLAUDE.md
- DESIGN.md
- index-html.md
- vite-env.d.ts
- vercel.json

## God Nodes (most connected - your core abstractions)
1. `connectSSE()` - 38 edges
2. `Icon()` - 36 edges
3. `setLiveState()` - 34 edges
4. `showToast()` - 33 edges
5. `resumeSession()` - 33 edges
6. `useWorkout()` - 33 edges
7. `react` - 32 edges
8. `initGlobalBar()` - 30 edges
9. `el()` - 29 edges
10. `buildInsertConfigureRow()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `_t()` --indirect_call--> `ke()`  [INFERRED]
  .claude/skills/impeccable/scripts/modern-screenshot.umd.js → src/features/programs/ProgramsPage.tsx
- `qt()` --indirect_call--> `ke()`  [INFERRED]
  .claude/skills/impeccable/scripts/modern-screenshot.umd.js → src/features/programs/ProgramsPage.tsx
- `enableInlineEdit()` --indirect_call--> `own()`  [INFERRED]
  .claude/skills/impeccable/scripts/live-browser.js → .claude/skills/impeccable/scripts/live-browser-dom.js
- `removalOriginalText()` --indirect_call--> `own()`  [INFERRED]
  .claude/skills/impeccable/scripts/live-browser.js → .claude/skills/impeccable/scripts/live-browser-dom.js
- `init()` --indirect_call--> `stopFocusOutIntoChrome()`  [INFERRED]
  .claude/skills/impeccable/scripts/live-browser.js → .claude/skills/impeccable/scripts/live-browser-dom.js

## Import Cycles
- None detected.

## Communities (99 total, 12 thin omitted)

### Community 0 - "live-browser.js"
Cohesion: 0.04
Nodes (92): applyPlaceholderSizingStyles(), buildPickedAnchorSnapshot(), buildPlaceholderResizeHandles(), buildSvelteExpressionTextMap(), buildSveltePropValuesFromLiveElement(), buildSveltePropValuesV2(), checkpointPayload(), clampVariantIndex() (+84 more)

### Community 1 - "resumeSession"
Cohesion: 0.07
Nodes (74): applyParamDefaults(), applyParamValue(), applyPlaceholderDimensions(), applySavedParamValues(), applySavedSessionMeta(), buildParamsPanel(), closedClipPath(), completeParameterGenerationIfReady() (+66 more)

### Community 2 - "ProfileModal.tsx"
Cohesion: 0.08
Nodes (46): firebase@^13.4.0, firebase, Alert(), Field(), PrimaryButton(), AuthModal(), run(), submit() (+38 more)

### Community 3 - "modern-screenshot.umd.js"
Cohesion: 0.08
Nodes (54): ae(), be(), bt(), Ce(), Ct(), de(), dt(), _e() (+46 more)

### Community 4 - "WorkoutStore.tsx"
Cohesion: 0.08
Nodes (50): EXERCISES, MUSCLE_GROUPS, OBJECTIVES, PROGRAM_EQUIPMENT, PROGRAMS, DEFAULT_ROUTINES, clean(), DAY_NAMES (+42 more)

### Community 5 - "el"
Cohesion: 0.08
Nodes (56): actionLabel(), applyConfigureBarChrome(), bindConfigureCountPillTooltip(), bindConfigureInlineControlHover(), bindConfigureModifierPillHover(), buildConfigureActionControl(), buildConfigureCountControl(), buildConfigureRow() (+48 more)

### Community 6 - "setLiveState"
Cohesion: 0.12
Nodes (48): applyLiveBarPreference(), beginNewLiveConfiguration(), cancelEditing(), cancelEditingToPicking(), cancelInsertConfigure(), clearAnnotations(), clearInsertPicking(), closeTunePopover() (+40 more)

### Community 7 - "captureElementToBlob"
Cohesion: 0.06
Nodes (46): absolutizeUrls(), averageRgb01(), beginEditPin(), bufferToBase64(), buildAnnotationsForCapture(), buildPinElement(), cancelEditingPin(), captureAndEmit() (+38 more)

### Community 8 - "package.json"
Cohesion: 0.06
Nodes (42): dependencies, canvas-confetti@^1.9.4, @fontsource-variable/bricolage-grotesque@^5.3.0, @fontsource-variable/figtree@^5.3.0, lucide-react@^1.77.0, react@^19.3.1, react-dom@^19.3.1, react-router-dom@^7.18.6 (+34 more)

### Community 9 - "renderDesignVisual"
Cohesion: 0.07
Nodes (40): buildCollapsible(), buildColorModels(), buildDesignHeader(), buildListHtml(), buildRadiiModels(), buildTypographyModels(), cssSafe(), designEmptyMessage() (+32 more)

### Community 10 - "Icon"
Cohesion: 0.19
Nodes (27): react, Icon(), PATHS, ABS_CIRCUITS, CARDIO_SESSIONS, WARMUPS, CustomExerciseSheet(), ExerciseDetailSheet() (+19 more)

### Community 11 - "connectSSE"
Cohesion: 0.10
Nodes (39): abandonForeignSession(), abandonSupersededGo(), abortSvelteComponentInjection(), cleanup(), cleanupAcceptedSession(), clearHandled(), clearMountErrorCard(), clearScrollY() (+31 more)

### Community 12 - "initPageChat"
Cohesion: 0.11
Nodes (38): applyGlobalBarLabelState(), armPageChatForTyping(), attachSteerFocusDebug(), attachSteerFocusGuard(), buildSteerProcessingDots(), clearSteerAwaitTimer(), collapsePageChat(), expandPageChat() (+30 more)

### Community 13 - "applyEditing"
Cohesion: 0.08
Nodes (37): addManualContextText(), applyEditing(), buildLocatorForLeaf(), canRestoreManualEditElement(), collectEditableTextRows(), visit(), collectManualContextPieces(), walk() (+29 more)

### Community 14 - "Components"
Cohesion: 0.06
Nodes (31): Buttons, Cards / Containers, Chips / Picks, Colors, Components, Dark switch, Design System: Le Studio, Do: (+23 more)

### Community 15 - "App.tsx"
Cohesion: 0.12
Nodes (24): react-dom, react-router-dom, ActiveWorkoutRoute, App(), ExercisesRoute, HomePage, MeasurementsRoute, PlanningRoute (+16 more)

### Community 16 - "initGlobalBar"
Cohesion: 0.11
Nodes (29): agentHasWorkInFlight(), agentStatusText(), barPaletteForTheme(), brandMarkSvg(), buildSteerQueueHint(), clearSteerFocusRecoverTimer(), designPanelCss(), detectPageTheme() (+21 more)

### Community 17 - "live.md"
Cohesion: 0.07
Nodes (26): Step 1: Parse the request, Step 2: Reuse the page, then start, Step 3: Generate, Step 4: Accept and close, Cleanup, Exit, First-time setup, Handle `accept` (+18 more)

### Community 18 - "HomePage.tsx"
Cohesion: 0.13
Nodes (24): activityIcon(), AuthContext, useAuth(), CATEGORY_TILES, dailyAffirmation(), formatClock(), freshExercises(), relativeDay() (+16 more)

### Community 19 - "updatePendingCounter"
Cohesion: 0.17
Nodes (27): clearStoredManualApplyState(), fetchPendingCount(), handleManualEditActivity(), hidePendingApplyDock(), manualApplyLoadingText(), manualApplyStateKey(), manualEditEventForCurrentPage(), numberOrNull() (+19 more)

### Community 20 - "AppShell.tsx"
Cohesion: 0.11
Nodes (21): Splash(), AppShell(), BottomItem(), DEFAULT_SPOTIFY, InstallButton(), InstallPromptEvent, NAV, OfflineBanner() (+13 more)

### Community 21 - "Responsive Design"
Cohesion: 0.08
Nodes (25): Assess Adaptation Challenge, Breakpoints: Content-Driven, Content Adaptation, Desktop Adaptation (Mobile → Desktop), Detect Input Method, Not Just Screen Size, Email Adaptation (Web → Email), Implement Adaptations, Layout Adaptation Patterns (+17 more)

### Community 22 - "impeccable/SKILL.md"
Cohesion: 0.08
Nodes (20): Craft floor, Refuse, Verify, /impeccable foundations, What "done" means, With an id: fix that one item, Without an argument: the roadmap, Constraints (+12 more)

### Community 23 - "createLiveBrowserDomHelpers"
Cohesion: 0.13
Nodes (19): createLiveBrowserDomHelpers(), activeElementDeep(), cloneWithoutChrome(), copyTextViaSelection(), cssId(), liveUiRoot(), makeFrozenAnchor(), own() (+11 more)

### Community 24 - "animate.md"
Cohesion: 0.09
Nodes (20): Accessibility and control, Choose material by meaning, Find the job, Hover, Implement to the runtime, Set the motion thesis, Timing and easing, Verify (+12 more)

### Community 25 - "onboard.md"
Cohesion: 0.09
Nodes (22): Assess Onboarding Needs, Context Over Ceremony, Contextual Help, Design Onboarding Experiences, Documentation & Help, Empty State Design, Feature Discovery & Adoption, Guided Tours & Walkthroughs (+14 more)

### Community 26 - "new-work.md"
Cohesion: 0.12
Nodes (13): Craft (deprecated alias), Apply, Live-mode signature params, Set the spatial thesis, Two isolated assessments, Verify, Visitor mode, Comp-led: the comp is a measured contract (+5 more)

### Community 27 - "lucide-react"
Cohesion: 0.19
Nodes (14): lucide-react, Sheet(), AFFIRMATIONS, DEFAULT_OBJECTIVES, EXERCISE_FILTERS, MEASUREMENT_FIELDS, MeasurementChart(), MeasurementsPage() (+6 more)

### Community 28 - "Impeccable Asset Producer"
Cohesion: 0.10
Nodes (18): Core Rule, Decision Comps, Impeccable Asset Producer, Input Contract, Output Contract, Review handoff, The job, Act on the receipt (+10 more)

### Community 29 - "The Toolkit"
Cohesion: 0.10
Nodes (20): Animate complex properties, Assess What "Extraordinary" Means Here, For data-heavy interfaces, For functional UI, For performance-critical UI, For visual/marketing surfaces, Implement with Discipline, Interact with the device (+12 more)

### Community 30 - "createLiveBrowserSessionState"
Cohesion: 0.19
Nodes (17): createLiveBrowserSessionState(), clearHandled(), clearScrollY(), clearSession(), isHandled(), loadSession(), markHandled(), nextCheckpointRevision() (+9 more)

### Community 31 - "PlanningPage.tsx"
Cohesion: 0.15
Nodes (15): canvas-confetti, ABS_FINISHER_IDEAS, ABS_FINISHER_OPTIONS, CARDIO_FINISHER_IDEAS, CARDIO_FINISHER_OPTIONS, FINISHERS, ACTIVITY_TYPES, WEEK_TEMPLATES (+7 more)

### Community 32 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 33 - "ExercisesPage.tsx"
Cohesion: 0.22
Nodes (13): categoryIcon(), BACK_ORDER_GUIDE, FOOT_PLACEMENT_GUIDE, GEAR, LEG_DAY_CATEGORIES, LEG_DAY_STEPS, ROUTINE_TEMPLATES, BackGuide() (+5 more)

### Community 34 - "actOnAgentTarget"
Cohesion: 0.29
Nodes (17): actOnAgentTarget(), agentTargetBusyReason(), agentTargetOverlayGone(), agentTargetTaken(), claimAgentTarget(), claimAndActOnAgentTarget(), declineAgentTargetBusy(), declineAgentTargetUnresolvable() (+9 more)

### Community 35 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 36 - "Generate Report"
Cohesion: 0.12
Nodes (15): 1. Accessibility (A11y), 2. Performance, 3. Theming, 4. Responsive Design, 5. Implementation Integrity (CRITICAL), Audit Health Score, Detailed Findings by Severity, Diagnostic Scan (+7 more)

### Community 37 - "audit.native.md"
Cohesion: 0.12
Nodes (15): 1. Accessibility (VoiceOver / TalkBack), 2. Performance, 3. Appearance & Theming, 4. Platform Conformance (CRITICAL), 5. Adaptivity, Audit Health Score, Detailed Findings by Severity, Diagnostic Scan (+7 more)

### Community 38 - "Handle `generate`"
Cohesion: 0.12
Nodes (16): 1. Read the screenshot (if present), 2. Wrap the element, 3. Load the action's reference, 4. Plan three variants: identity first, then mode, then axes, 5. Apply the freeform prompt (if present), 6. Deliver variants, 7. Parameters (composition-sized, 0-4 per variant), 8. Signal done (+8 more)

### Community 39 - "mountSvelteComponentVariant"
Cohesion: 0.18
Nodes (16): applyOriginalAttrsToSvelteAnchor(), commitAcceptedSvelteComponentToDom(), componentModuleCandidates(), cyclingCounterText(), cyclingShownVariant(), describeMountFailure(), detectDevServerBase(), getMountedSvelteComponentAnchor() (+8 more)

### Community 40 - "new-work-world.md"
Cohesion: 0.13
Nodes (11): Comps, Directions, Operate, Comps, Directions, Persuade and Experience, Comps, Directions (+3 more)

### Community 41 - "New visual work"
Cohesion: 0.14
Nodes (14): 1. Decide what is already true, 2. Ask what will change the work, 3. Choose the right amount of invention, 4. Commit the world, 5. Record the decision, 6. Build with full commitment, 7. Inspect and finish, Both paths (+6 more)

### Community 42 - "optimize.md"
Cohesion: 0.14
Nodes (13): Animation Performance, Assess Performance Issues, Core Web Vitals Optimization, Cumulative Layout Shift (CLS < 0.1), Interaction to Next Paint (INP < 200ms), Largest Contentful Paint (LCP < 2.5s), Loading Performance, Network Optimization (+5 more)

### Community 43 - "scheduleAcceptCleanup"
Cohesion: 0.23
Nodes (14): acceptedDomAlreadyClean(), clearHandledWrapperReloadStamp(), commitAcceptedVariantToDom(), deferredRecoverySuperseded(), ensureAcceptedDomClean(), findAcceptedRuntimeWrappers(), handledWrapperReloadKey(), reloadAfterMissingAcceptedDom() (+6 more)

### Community 44 - "critique.md"
Cohesion: 0.15
Nodes (12): Action Summary, Ask the User, Assessment A: Design Review, Assessment B: Detector + Browser Evidence, Assessment Orchestration, Deliver the Report, Hard Invariants, Persist the Snapshot (+4 more)

### Community 45 - "Scan mode (approach C: auto-extract, then confirm descriptive language)"
Cohesion: 0.15
Nodes (13): Component translation rules, Narrative mapping, Scan mode (approach C: auto-extract, then confirm descriptive language), Schema, Step 1: Find the design assets, Step 2: Auto-extract what can be auto-extracted, Step 2b: Stage the frontmatter, Step 3: Ask the user for qualitative language (+5 more)

### Community 46 - "Simplify the Design"
Cohesion: 0.17
Nodes (11): Assess Current State, Code Simplification, Content Simplification, Document Removed Complexity, Information Architecture, Interaction Simplification, Layout Simplification, Plan Simplification (+3 more)

### Community 47 - "Hardening Dimensions"
Cohesion: 0.17
Nodes (11): Accessibility Resilience, Assess Hardening Needs, Edge Cases & Boundary Conditions, Error Handling, Hardening Dimensions, Input Validation & Sanitization, Internationalization (i18n), Performance Resilience (+3 more)

### Community 49 - "Product"
Cohesion: 0.17
Nodes (11): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+3 more)

### Community 50 - "clarify.md"
Cohesion: 0.18
Nodes (10): Actions and navigation, Audit the language, Errors and permissions, Forms, Help and instructional text, Loading, empty, and success states, Rewrite by function, Set the message hierarchy (+2 more)

### Community 51 - "Generate Combined Critique Report"
Cohesion: 0.18
Nodes (11): All Findings, Design Health Score, Design Specificity Verdict, Generate Combined Critique Report, Minor Observations, Overall Impression, Persona Red Flags, Priority Issues (+3 more)

### Community 52 - "Nielsen's 10 Heuristics"
Cohesion: 0.18
Nodes (11): 10. Help and Documentation, 1. Visibility of System Status, 2. Match Between System and Real World, 3. User Control and Freedom, 4. Consistency and Standards, 5. Error Prevention, 6. Recognition Rather Than Recall, 7. Flexibility and Efficiency of Use (+3 more)

### Community 53 - "document.md"
Cohesion: 0.18
Nodes (10): Pitfalls, Seed mode, Step 1: Route through new-work's workshop, Step 2: Write seed DESIGN.md, Step 3: Confirm, Style guidelines, The frontmatter: token schema, The markdown body: eight sections (canonical order) (+2 more)

### Community 54 - "polish.md"
Cohesion: 0.18
Nodes (10): 1. Establish the system, 2. Gather the evidence, 3. Triage, 4. Polish the whole path, 5. Verify and finish, Color, imagery, and icons, Content and code, Flow and hierarchy (+2 more)

### Community 55 - "quieter.md"
Cohesion: 0.18
Nodes (10): Assess Current State, Color Refinement, Composition Refinement, Motion Reduction, Plan Refinement, Refine the Design, Simplification, Verify Quality (+2 more)

### Community 56 - "Cognitive Load Assessment"
Cohesion: 0.20
Nodes (9): Cognitive Load Assessment, Cognitive Load Checklist, Critique rubric, Extraneous Load: Bad Design, Germane Load: Learning Effort, Heuristics Scoring Guide, Intrinsic Load: The Task Itself, The Working Memory Rule (+1 more)

### Community 57 - "Init flow"
Cohesion: 0.20
Nodes (10): Completion gate, Init flow, Step 1: Load current state, Step 2: Explore the project, Step 3: Interview for product truth, Step 4: Write PRODUCT.md, Step 5: Record workflow defaults, Step 6: Wrap up or resume (+2 more)

### Community 58 - "Common Cognitive Load Violations"
Cohesion: 0.22
Nodes (9): 1. The Wall of Options, 2. The Memory Bridge, 3. The Hidden Navigation, 4. The Jargon Barrier, 5. The Visual Noise Floor, 6. The Inconsistent Pattern, 7. The Multi-Task Demand, 8. The Context Switch (+1 more)

### Community 59 - "doctor.md"
Cohesion: 0.22
Nodes (8): Monorepo notes, Opting out of the boot check, Step 1: Run the pass, Step 2: Act by severity, Step 3: Deprecated fields are binding, Step 4: Do not overclaim on truth drift, Step 5: Compact DESIGN.md only with consent, What this owns, and what it does not

### Community 60 - "iOS platform"
Cohesion: 0.22
Nodes (9): Color & materials, Components & controls, iOS platform, Layout & structure, Motion, The iOS slop test, Touch targets, Typography (+1 more)

### Community 61 - "Operate mode depth (and Read notes)"
Cohesion: 0.22
Nodes (9): Color, Components, Layout, Motion, Operate mode depth (and Read notes), Product constraints, Product permissions, The product slop test (+1 more)

### Community 62 - "Shape"
Cohesion: 0.22
Nodes (8): Cadence, Confirm and stop, Phase 1: Discovery interview, Phase 2: Resolve the design direction, Phase 3: Write the brief, Round 1: purpose, people, and outcome, Round 2: material, behavior, and boundaries, Shape

### Community 63 - "typeset.md"
Cohesion: 0.22
Nodes (8): Apply, Line breaks, Live-mode signature params, Optical alignment, Set the system, Two isolated assessments, Verify, Visitor mode

### Community 64 - "syncEditBadgeHitProxies"
Cohesion: 0.31
Nodes (9): bindEditBadgeProxy(), editBadgeProxyTargets(), initEditBadgeHitProxies(), positionEditBadge(), proxyMouseEvent(), setImportantStyle(), styleEditBadgeProxy(), syncEditBadgeHitProxies() (+1 more)

### Community 65 - "adapt.native.md"
Cohesion: 0.25
Nodes (7): Adaptation Strategies, Assess Adaptation Challenge, Implement & Verify, Orientation & foldables, Phone → Tablet (iPad / large screens), Platform → platform (iOS ↔ Android), Web → native (porting a website or web app)

### Community 66 - "Android platform"
Cohesion: 0.25
Nodes (8): Android platform, Color & theming, Components & motion, Layout & structure, The Android slop test, Touch targets, Typography, Verifying the build

### Community 67 - "colorize.md"
Cohesion: 0.25
Nodes (7): Apply at system scale, Audit before choosing, Choose a strategy, Contrast and perception, Live-mode signature params, Verify, Visitor mode

### Community 68 - "Persona-Based Design Testing"
Cohesion: 0.25
Nodes (8): 1. Impatient Power User: "Alex", 2. Confused First-Timer: "Jordan", 3. Accessibility-Dependent User: "Sam", 4. Deliberate Stress Tester: "Riley", 5. Distracted Mobile User: "Casey", Persona-Based Design Testing, Project-Specific Personas, Selecting Personas

### Community 69 - "Extract Flow"
Cohesion: 0.25
Nodes (7): Extract Flow, Step 1: Discover the Design System, Step 2: Identify Patterns, Step 3: Plan Extraction, Step 4: Extract & Enrich, Step 5: Migrate, Step 6: Document

### Community 70 - "Impeccable Finish Reviewer"
Cohesion: 0.29
Nodes (6): Checks, in order, Disposition, Impeccable Finish Reviewer, Input Contract, Output Contract, Verdict Pass

### Community 71 - "Impeccable Manual Edit Applier"
Cohesion: 0.29
Nodes (6): Checks, Entry Atomicity, Impeccable Manual Edit Applier, Input Contract, Output Contract, Workflow

### Community 72 - "Frontend Design"
Cohesion: 0.29
Nodes (6): Design principles, Frontend Design, Ground your designs in the subject matter, More on writing in design, Process: plan, review against the brief, build, critique, Restraint and self-critique

### Community 73 - "Impeccable Finish Reviewer"
Cohesion: 0.29
Nodes (6): Checks, in order, Disposition, Impeccable Finish Reviewer, Input Contract, Output Contract, Verdict Pass

### Community 74 - "Impeccable Manual Edit Applier"
Cohesion: 0.29
Nodes (6): Checks, Entry Atomicity, Impeccable Manual Edit Applier, Input Contract, Output Contract, Workflow

### Community 75 - "live-browser-ignores.js"
Cohesion: 0.52
Nodes (6): globToRegex(), matchesScope(), normalizeIgnoreRule(), normalizeIgnoreValue(), pageCandidates(), resolveDetectIgnores()

### Community 76 - "Glow Up Lab"
Cohesion: 0.29
Nodes (6): Différences avec l'app d'origine, Démarrer, Glow Up Lab, Limite connue, Organisation, Stack

### Community 77 - "Impeccable Motion Reviewer"
Cohesion: 0.33
Nodes (5): Checks, in order, Impeccable Motion Reviewer, Input Contract, Output Contract, Verdict Pass

### Community 78 - "interface"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 79 - "interface"
Cohesion: 0.33
Nodes (5): interface, display_name, short_description, policy, allow_implicit_invocation

### Community 80 - "bolder.md"
Cohesion: 0.33
Nodes (5): Before you finish, Scope is sovereign, The amplification, The skeleton test, Why it reads flat

### Community 81 - "scopeCssBlock"
Cohesion: 0.33
Nodes (6): findMatchingCssBrace(), prefixCssSelectors(), scopeCssBlock(), shouldScopeNestedCssAtRule(), splitCssSelectorList(), unwrapSvelteGlobalSelector()

### Community 82 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 83 - "Impeccable Documenter"
Cohesion: 0.40
Nodes (4): Impeccable Documenter, Input Contract, Output Contract, Workflow

### Community 84 - "Impeccable Documenter"
Cohesion: 0.40
Nodes (4): Impeccable Documenter, Input Contract, Output Contract, Workflow

### Community 85 - "Visualize: Direction Comps & Asset Production"
Cohesion: 0.40
Nodes (5): After approval: the comp becomes a spec, Generate three compositional options, One approval point, Plates and provenance, Visualize: Direction Comps & Asset Production

### Community 86 - "interface"
Cohesion: 0.50
Nodes (3): interface, display_name, short_description

### Community 87 - "Scoring the report"
Cohesion: 0.50
Nodes (4): Issue Severity (P0–P3), Reference Material, Score Summary, Scoring the report

## Knowledge Gaps
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Critique rubric` connect `Cognitive Load Assessment` to `Persona-Based Design Testing`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Should `live-browser.js` be split into smaller, more focused modules?**
  _Cohesion score 0.037800687285223365 - nodes in this community are weakly interconnected._
- **Why does `ProgramsPage()` connect `App.tsx` to `Icon`, `modern-screenshot.umd.js`, `PlanningPage.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `resumeSession` be split into smaller, more focused modules?**
  _Cohesion score 0.06812291743798593 - nodes in this community are weakly interconnected._
- **Why does `ke()` connect `modern-screenshot.umd.js` to `App.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **Should `ProfileModal.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07978142076502732 - nodes in this community are weakly interconnected._
- **Should `modern-screenshot.umd.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08408953418027829 - nodes in this community are weakly interconnected._