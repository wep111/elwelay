# Security Specification - Anjal Al-Walily Coffee

## Data Invariants
1. A user profile can only be read, created, or updated by the owner (UID match).
2. An order must belong to a valid user.
3. An order can only be read or listed by its owner (userId match).
4. Orders cannot be modified by users after creation (except maybe by system/admin which isn't defined yet, but we'll lock it down for users).

## The Dirty Dozen Payloads
1. Attempt to read `users/attacker_uid` as `victim_uid` -> DENY
2. Attempt to create `users/victim_uid` with `request.auth.uid = attacker_uid` -> DENY
3. Attempt to update another user's address -> DENY
4. Attempt to update user profile and inject `isAdmin: true` -> DENY (via `hasOnly` and strict schema)
5. Attempt to read `orders/victim_order_id` -> DENY
6. Attempt to list orders and get victim's orders -> DENY (rule forces query filter)
7. Attempt to create order with `userId: victim_uid` -> DENY
8. Attempt to update an order's `totalPrice` after it was placed -> DENY
9. Attempt to inject a 1MB string into user `name` -> DENY (size limit)
10. Attempt to create user without required `email` -> DENY
11. Attempt to create order for a non-existent user profile -> DENY (`exists()` check)
12. Attempt to delete another user's profile -> DENY

## Test Runner (Logic Overview)
The `firestore.rules` will enforce these through helpers and strict match blocks.
