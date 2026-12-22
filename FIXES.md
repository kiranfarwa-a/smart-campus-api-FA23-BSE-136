# Fixes

## Bug 1: App did not start
- File: src/models/ServiceRequest.js
- Why it happened: A comma was missing after the `priority` field, which caused a syntax error.
- Fix:I added the comma so that the app could start.

## Bug 2: Students could use admin routes
- File: src/middleware/auth.js
- Why it happened: `requireAdmin` used `=` (assignment) instead of `===`, so every user became an admin.
- Fix: Changed it to `===`.

## Bug 3: Request statuses could be skipped
- File: src/utils/workflow.js
- Why it happened: `canTransition` accepted any later status.
- Fix: Only the next status is now allowed.

## Bug 4: Students could read other students' requests
- File: src/routes/requests.js
- Why it happened: `GET /:id` did not check ownership.
- Fix: Added the `isOwnerOrAdmin` check, which returns 403.

## Bug 5: Wrong unresolved statistics
- File: src/routes/requests.js
- Why it happened: Only `Resolved` was excluded, so `Closed` requests were counted.
- Fix: Count only `Submitted`, `Assigned` and `In Progress`.

## Bug 6: Password hash sent in responses
- File: src/models/User.js
- Why it happened: The whole user document was returned by register, login and me.
- Fix: A `toJSON` transform now removes `password`.

## Bug 7: Stack traces leaked and bad input returned 500
- File: src/middleware/errorHandler.js
- Why it happened: The handler sent `err.stack` to the client and did not handle invalid ids or values.
- Fix: Removed the stack, hid 500 messages, and return 400 for CastError and ValidationError.

## Warning: Duplicate schema index
- File: src/models/User.js
- Why it happened: The email index was declared twice (`unique: true` and `schema.index`).
- Fix: Removed the extra `schema.index` line.
