# @n8n-dev/n8n-nodes-microsoft-graph

![microsoft-graph Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-microsoft-graph.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-microsoft-graph)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing microsoft-graph API integrations by hand.**

Every time you connect n8n to microsoft-graph, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to microsoft-graph took 5 minutes, not half a day?**

This node gives you **418+ resources** out of the box: **Admin Admin**, **Admin Service Announcement**, **Admin Functions**, **Admin Actions**, **Agreement Acceptances Agreement Acceptance**, and 413 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-microsoft-graph
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-microsoft-graph`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **microsoft-graph API** → paste your API key
3. Drag the **microsoft-graph** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Admin Admin</b> (2 operations)</summary>

- Get admin
- Patch Update admin

</details>

<details>
<summary><b>Admin Service Announcement</b> (32 operations)</summary>

- Delete navigation property serviceAnnouncement for admin
- Get serviceAnnouncement from admin
- Patch Update the navigation property serviceAnnouncement in admin
- Get List healthOverviews
- Post Create new navigation property to healthOverviews for admin
- Delete navigation property healthOverviews for admin
- Get healthOverviews from admin
- Patch Update the navigation property healthOverviews in admin
- Get issues from admin
- Post Create new navigation property to issues for admin
- Delete navigation property issues for admin
- Get issues from admin
- Patch Update the navigation property issues in admin
- Get List issues
- Post Create new navigation property to issues for admin
- Delete navigation property issues for admin
- Get issues from admin
- Patch Update the navigation property issues in admin
- Get List serviceAnnouncement messages
- Post Create new navigation property to messages for admin
- Delete navigation property messages for admin
- Get messages from admin
- Patch Update the navigation property messages in admin
- Get List attachments
- Post Create new navigation property to attachments for admin
- Delete navigation property attachments for admin
- Get attachments from admin
- Patch Update the navigation property attachments in admin
- Get content for the navigation property attachments from admin
- Put Update content for the navigation property attachments in admin
- Get attachmentsArchive for the navigation property messages from admin
- Put Update attachmentsArchive for the navigation property messages in admin

</details>

<details>
<summary><b>Admin Functions</b> (2 operations)</summary>

- Get Invoke function incidentReport
- Get Invoke function incidentReport

</details>

<details>
<summary><b>Admin Actions</b> (6 operations)</summary>

- Post Invoke action archive
- Post Invoke action favorite
- Post Invoke action markRead
- Post Invoke action markUnread
- Post Invoke action unarchive
- Post Invoke action unfavorite

</details>

<details>
<summary><b>Agreement Acceptances Agreement Acceptance</b> (5 operations)</summary>

- Get entities from agreementAcceptances
- Post Add new entity to agreementAcceptances
- Delete entity from agreementAcceptances
- Get entity from agreementAcceptances by key
- Patch Update entity in agreementAcceptances

</details>

<details>
<summary><b>Agreements Agreement</b> (5 operations)</summary>

- Get entities from agreements
- Post Add new entity to agreements
- Delete entity from agreements
- Get entity from agreements by key
- Patch Update entity in agreements

</details>

<details>
<summary><b>Agreements Agreement Acceptance</b> (5 operations)</summary>

- Get List acceptances
- Post Create new navigation property to acceptances for agreements
- Delete navigation property acceptances for agreements
- Get acceptances from agreements
- Patch Update the navigation property acceptances in agreements

</details>

<details>
<summary><b>Agreements Agreement File</b> (13 operations)</summary>

- Delete navigation property file for agreements
- Get agreementFile
- Patch Update the navigation property file in agreements
- Get localizations from agreements
- Post Create new navigation property to localizations for agreements
- Delete navigation property localizations for agreements
- Get localizations from agreements
- Patch Update the navigation property localizations in agreements
- Get versions from agreements
- Post Create new navigation property to versions for agreements
- Delete navigation property versions for agreements
- Get versions from agreements
- Patch Update the navigation property versions in agreements

</details>

<details>
<summary><b>Agreements Agreement File Localization</b> (10 operations)</summary>

- Get files from agreements
- Post Create agreementFileLocalization
- Delete navigation property files for agreements
- Get files from agreements
- Patch Update the navigation property files in agreements
- Get versions from agreements
- Post Create new navigation property to versions for agreements
- Delete navigation property versions for agreements
- Get versions from agreements
- Patch Update the navigation property versions in agreements

</details>

<details>
<summary><b>App Catalogs App Catalogs</b> (2 operations)</summary>

- Get appCatalogs
- Patch Update appCatalogs

</details>

<details>
<summary><b>App Catalogs Teams App</b> (13 operations)</summary>

- Get List teamsApp
- Post Publish teamsapp
- Delete navigation property teamsApps for appCatalogs
- Get teamsApps from appCatalogs
- Patch Update the navigation property teamsApps in appCatalogs
- Get appDefinitions from appCatalogs
- Post Update teamsApp
- Delete navigation property appDefinitions for appCatalogs
- Get appDefinitions from appCatalogs
- Patch Update the navigation property appDefinitions in appCatalogs
- Delete navigation property bot for appCatalogs
- Get teamworkBot
- Patch Update the navigation property bot in appCatalogs

</details>

<details>
<summary><b>Applications Application</b> (7 operations)</summary>

- Get List applications
- Post Create application
- Delete application
- Get application
- Patch Update application
- Get logo for application from applications
- Put Update logo for application in applications

</details>

<details>
<summary><b>Applications Directory Object</b> (5 operations)</summary>

- Get createdOnBehalfOf from applications
- Get owners from applications
- Get ref of owners from applications
- Post Create new navigation property ref to owners for applications
- Delete ref of navigation property owners for applications

</details>

<details>
<summary><b>Applications Extension Property</b> (5 operations)</summary>

- Get List extensionProperties directory extensions
- Post Create extensionProperty directory extension
- Delete navigation property extensionProperties for applications
- Get extensionProperties from applications
- Patch Update the navigation property extensionProperties in applications

</details>

<details>
<summary><b>Applications Federated Identity Credential</b> (5 operations)</summary>

- Get List federatedIdentityCredentials
- Post Create federatedIdentityCredential
- Delete navigation property federatedIdentityCredentials for applications
- Get federatedIdentityCredentials from applications
- Patch Update the navigation property federatedIdentityCredentials in applications

</details>

<details>
<summary><b>Applications Home Realm Discovery Policy</b> (2 operations)</summary>

- Get homeRealmDiscoveryPolicies from applications
- Get homeRealmDiscoveryPolicies from applications

</details>

<details>
<summary><b>Applications Actions</b> (14 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action addKey
- Post Invoke action addPassword
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action removeKey
- Post Invoke action removePassword
- Post Invoke action restore
- Post Invoke action setVerifiedPublisher
- Post Invoke action unsetVerifiedPublisher

</details>

<details>
<summary><b>Directory Object App Role Assignment</b> (18 operations)</summary>

- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment
- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment
- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment
- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment
- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment
- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment
- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment
- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment
- Get the items of type microsoft graph appRoleAssignment in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph appRoleAssignment

</details>

<details>
<summary><b>Directory Object Endpoint</b> (18 operations)</summary>

- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint
- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint
- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint
- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint
- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint
- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint
- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint
- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint
- Get the items of type microsoft graph endpoint in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph endpoint

</details>

<details>
<summary><b>Directory Object Service Principal</b> (56 operations)</summary>

- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal
- Get the items of type microsoft graph servicePrincipal in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph servicePrincipal

</details>

<details>
<summary><b>Directory Object User</b> (52 operations)</summary>

- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user
- Get the items of type microsoft graph user in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph user

</details>

<details>
<summary><b>Applications Token Issuance Policy</b> (4 operations)</summary>

- Get List assigned tokenIssuancePolicies
- Get List assigned tokenIssuancePolicies
- Post Create new navigation property ref to tokenIssuancePolicies for applications
- Delete ref of navigation property tokenIssuancePolicies for applications

</details>

<details>
<summary><b>Applications Token Lifetime Policy</b> (4 operations)</summary>

- Get List assigned tokenLifetimePolicy
- Get List assigned tokenLifetimePolicy
- Post Create new navigation property ref to tokenLifetimePolicies for applications
- Delete ref of navigation property tokenLifetimePolicies for applications

</details>

<details>
<summary><b>Applications Functions</b> (1 operations)</summary>

- Get Invoke function delta

</details>

<details>
<summary><b>Application Templates Application Template</b> (2 operations)</summary>

- Get List applicationTemplates
- Get applicationTemplate

</details>

<details>
<summary><b>Application Templates Actions</b> (1 operations)</summary>

- Post Invoke action instantiate

</details>

<details>
<summary><b>Audit Logs Audit Log Root</b> (2 operations)</summary>

- Get auditLogs
- Patch Update auditLogs

</details>

<details>
<summary><b>Audit Logs Directory Audit</b> (5 operations)</summary>

- Get List directoryAudits
- Post Create new navigation property to directoryAudits for auditLogs
- Delete navigation property directoryAudits for auditLogs
- Get directoryAudits from auditLogs
- Patch Update the navigation property directoryAudits in auditLogs

</details>

<details>
<summary><b>Audit Logs Provisioning Object Summary</b> (5 operations)</summary>

- Get List provisioningObjectSummary
- Post Create new navigation property to provisioning for auditLogs
- Delete navigation property provisioning for auditLogs
- Get provisioning from auditLogs
- Patch Update the navigation property provisioning in auditLogs

</details>

<details>
<summary><b>Audit Logs Sign In</b> (5 operations)</summary>

- Get List signIns
- Post Create new navigation property to signIns for auditLogs
- Delete navigation property signIns for auditLogs
- Get signIns from auditLogs
- Patch Update the navigation property signIns in auditLogs

</details>

<details>
<summary><b>Authentication Method Configurations Authentication Method Configuration</b> (5 operations)</summary>

- Get entities from authenticationMethodConfigurations
- Post Add new entity to authenticationMethodConfigurations
- Delete entity from authenticationMethodConfigurations
- Get entity from authenticationMethodConfigurations by key
- Patch Update entity in authenticationMethodConfigurations

</details>

<details>
<summary><b>Authentication Methods Policy Authentication Methods Policy</b> (2 operations)</summary>

- Get authenticationMethodsPolicy
- Patch Update authenticationMethodsPolicy

</details>

<details>
<summary><b>Authentication Methods Policy Authentication Method Configuration</b> (5 operations)</summary>

- Get authenticationMethodConfigurations from authenticationMethodsPolicy
- Post Create new navigation property to authenticationMethodConfigurations for authenticationMethodsPolicy
- Delete navigation property authenticationMethodConfigurations for authenticationMethodsPolicy
- Get authenticationMethodConfigurations from authenticationMethodsPolicy
- Patch Update the navigation property authenticationMethodConfigurations in authenticationMethodsPolicy

</details>

<details>
<summary><b>Branding Organizational Branding</b> (8 operations)</summary>

- Get branding
- Patch Update branding
- Get backgroundImage for organizationalBranding from branding
- Put Update backgroundImage for organizationalBranding in branding
- Get bannerLogo for organizationalBranding from branding
- Put Update bannerLogo for organizationalBranding in branding
- Get squareLogo for organizationalBranding from branding
- Put Update squareLogo for organizationalBranding in branding

</details>

<details>
<summary><b>Branding Organizational Branding Localization</b> (11 operations)</summary>

- Get List localizations
- Post Create organizationalBrandingLocalization
- Delete navigation property localizations for branding
- Get localizations from branding
- Patch Update the navigation property localizations in branding
- Get backgroundImage for the navigation property localizations from branding
- Put Update backgroundImage for the navigation property localizations in branding
- Get bannerLogo for the navigation property localizations from branding
- Put Update bannerLogo for the navigation property localizations in branding
- Get squareLogo for the navigation property localizations from branding
- Put Update squareLogo for the navigation property localizations in branding

</details>

<details>
<summary><b>Certificate Based Auth Configuration Certificate Based Auth Configuration</b> (5 operations)</summary>

- Get entities from certificateBasedAuthConfiguration
- Post Add new entity to certificateBasedAuthConfiguration
- Delete entity from certificateBasedAuthConfiguration
- Get entity from certificateBasedAuthConfiguration by key
- Patch Update entity in certificateBasedAuthConfiguration

</details>

<details>
<summary><b>Chats Chat</b> (5 operations)</summary>

- Get List chats
- Post Create chat
- Delete entity from chats
- Get chat
- Patch Update chat

</details>

<details>
<summary><b>Chats Teams App Installation</b> (7 operations)</summary>

- Get List apps in chat
- Post Add app to chat
- Delete navigation property installedApps for chats
- Get installedApps from chats
- Patch Update the navigation property installedApps in chats
- Get teamsApp from chats
- Get teamsAppDefinition from chats

</details>

<details>
<summary><b>Chats Actions</b> (11 operations)</summary>

- Post Invoke action upgrade
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action hideForUser
- Post Invoke action markChatReadForUser
- Post Invoke action markChatUnreadForUser
- Post Invoke action sendActivityNotification
- Post Invoke action unhideForUser

</details>

<details>
<summary><b>Chats Chat Message Info</b> (3 operations)</summary>

- Delete navigation property lastMessagePreview for chats
- Get lastMessagePreview from chats
- Patch Update the navigation property lastMessagePreview in chats

</details>

<details>
<summary><b>Chats Conversation Member</b> (5 operations)</summary>

- Get List members of a chat
- Post Add member to a chat
- Delete navigation property members for chats
- Get members from chats
- Patch Update the navigation property members in chats

</details>

<details>
<summary><b>Chats Chat Message</b> (20 operations)</summary>

- Get List messages in a chat
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for chats
- Get messages from chats
- Patch Update the navigation property messages in chats
- Get List hostedContents
- Post Create new navigation property to hostedContents for chats
- Delete navigation property hostedContents for chats
- Get hostedContents from chats
- Patch Update the navigation property hostedContents in chats
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for chats
- Get replies from chats
- Patch Update the navigation property replies in chats
- Get List hostedContents
- Post Create new navigation property to hostedContents for chats
- Delete navigation property hostedContents for chats
- Get hostedContents from chats
- Patch Update the navigation property hostedContents in chats

</details>

<details>
<summary><b>Chats Functions</b> (3 operations)</summary>

- Get Invoke function getAllMessages
- Get Invoke function delta
- Get Invoke function delta

</details>

<details>
<summary><b>Chats Pinned Chat Message Info</b> (6 operations)</summary>

- Get List pinnedChatMessages in a chat
- Post Pin a message in a chat
- Delete navigation property pinnedMessages for chats
- Get pinnedMessages from chats
- Patch Update the navigation property pinnedMessages in chats
- Get message from chats

</details>

<details>
<summary><b>Chats Teams Tab</b> (6 operations)</summary>

- Get List tabs in chat
- Post Add tab to chat
- Delete navigation property tabs for chats
- Get tabs from chats
- Patch Update the navigation property tabs in chats
- Get teamsApp from chats

</details>

<details>
<summary><b>Communications Cloud Communications</b> (2 operations)</summary>

- Get communications
- Patch Update communications

</details>

<details>
<summary><b>Communications Call Record</b> (15 operations)</summary>

- Get callRecords from communications
- Post Create new navigation property to callRecords for communications
- Delete navigation property callRecords for communications
- Get callRecords from communications
- Patch Update the navigation property callRecords in communications
- Get List callRecord sessions
- Post Create new navigation property to sessions for communications
- Delete navigation property sessions for communications
- Get sessions from communications
- Patch Update the navigation property sessions in communications
- Get segments from communications
- Post Create new navigation property to segments for communications
- Delete navigation property segments for communications
- Get segments from communications
- Patch Update the navigation property segments in communications

</details>

<details>
<summary><b>Communications Functions</b> (2 operations)</summary>

- Get Invoke function getDirectRoutingCalls
- Get Invoke function getPstnCalls

</details>

<details>
<summary><b>Communications Call</b> (25 operations)</summary>

- Get calls from communications
- Post Create call
- Delete navigation property calls for communications
- Get calls from communications
- Patch Update the navigation property calls in communications
- Get audioRoutingGroups from communications
- Post Create new navigation property to audioRoutingGroups for communications
- Delete navigation property audioRoutingGroups for communications
- Get audioRoutingGroups from communications
- Patch Update the navigation property audioRoutingGroups in communications
- Get List contentSharingSessions
- Post Create new navigation property to contentSharingSessions for communications
- Delete navigation property contentSharingSessions for communications
- Get contentSharingSessions from communications
- Patch Update the navigation property contentSharingSessions in communications
- Get operations from communications
- Post Create new navigation property to operations for communications
- Delete navigation property operations for communications
- Get operations from communications
- Patch Update the navigation property operations in communications
- Get List participants
- Post Create new navigation property to participants for communications
- Delete navigation property participants for communications
- Get participants from communications
- Patch Update the navigation property participants in communications

</details>

<details>
<summary><b>Communications Actions</b> (25 operations)</summary>

- Post Invoke action logTeleconferenceDeviceQuality
- Post Invoke action addLargeGalleryView
- Post Invoke action answer
- Post Invoke action cancelMediaProcessing
- Post Invoke action changeScreenSharingRole
- Post Invoke action keepAlive
- Post Invoke action mute
- Post Invoke action playPrompt
- Post Invoke action recordResponse
- Post Invoke action redirect
- Post Invoke action reject
- Post Invoke action subscribeToTone
- Post Invoke action transfer
- Post Invoke action unmute
- Post Invoke action updateRecordingStatus
- Post Invoke action invite
- Post Invoke action mute
- Post Invoke action startHoldMusic
- Post Invoke action stopHoldMusic
- Post Invoke action getPresencesByUserId
- Post Invoke action createOrGet
- Post Invoke action clearPresence
- Post Invoke action clearUserPreferredPresence
- Post Invoke action setPresence
- Post Invoke action setUserPreferredPresence

</details>

<details>
<summary><b>Communications Online Meeting</b> (17 operations)</summary>

- Get onlineMeeting
- Post Create new navigation property to onlineMeetings for communications
- Delete navigation property onlineMeetings for communications
- Get onlineMeetings from communications
- Patch Update the navigation property onlineMeetings in communications
- Get List meetingAttendanceReports
- Post Create new navigation property to attendanceReports for communications
- Delete navigation property attendanceReports for communications
- Get attendanceReports from communications
- Patch Update the navigation property attendanceReports in communications
- Get List attendanceRecords
- Post Create new navigation property to attendanceRecords for communications
- Delete navigation property attendanceRecords for communications
- Get attendanceRecords from communications
- Patch Update the navigation property attendanceRecords in communications
- Get attendeeReport for the navigation property onlineMeetings from communications
- Put Update attendeeReport for the navigation property onlineMeetings in communications

</details>

<details>
<summary><b>Communications Presence</b> (5 operations)</summary>

- Get presences from communications
- Post Create new navigation property to presences for communications
- Delete navigation property presences for communications
- Get presences from communications
- Patch Update the navigation property presences in communications

</details>

<details>
<summary><b>Compliance Compliance</b> (2 operations)</summary>

- Get compliance
- Patch Update compliance

</details>

<details>
<summary><b>Connections External Connection</b> (5 operations)</summary>

- Get entities from connections
- Post Add new entity to connections
- Delete entity from connections
- Get entity from connections by key
- Patch Update entity in connections

</details>

<details>
<summary><b>Connections External Group</b> (10 operations)</summary>

- Get groups from connections
- Post Create externalGroup
- Delete navigation property groups for connections
- Get groups from connections
- Patch Update the navigation property groups in connections
- Get members from connections
- Post Create identity
- Delete navigation property members for connections
- Get members from connections
- Patch Update the navigation property members in connections

</details>

<details>
<summary><b>Connections External Item</b> (5 operations)</summary>

- Get items from connections
- Post Create new navigation property to items for connections
- Delete navigation property items for connections
- Get items from connections
- Patch Update the navigation property items in connections

</details>

<details>
<summary><b>Connections Connection Operation</b> (5 operations)</summary>

- Get operations from connections
- Post Create new navigation property to operations for connections
- Delete navigation property operations for connections
- Get operations from connections
- Patch Update the navigation property operations in connections

</details>

<details>
<summary><b>Connections Schema</b> (3 operations)</summary>

- Delete navigation property schema for connections
- Get schema
- Patch Update the navigation property schema in connections

</details>

<details>
<summary><b>Contacts Org Contact</b> (5 operations)</summary>

- Get List orgContacts
- Post Add new entity to contacts
- Delete entity from contacts
- Get orgContact
- Patch Update entity in contacts

</details>

<details>
<summary><b>Contacts Directory Object</b> (7 operations)</summary>

- Get directReports from contacts
- Get directReports from contacts
- Get manager
- Get memberOf from contacts
- Get memberOf from contacts
- Get transitiveMemberOf from contacts
- Get transitiveMemberOf from contacts

</details>

<details>
<summary><b>Directory Object Org Contact</b> (42 operations)</summary>

- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact
- Get the items of type microsoft graph orgContact in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph orgContact

</details>

<details>
<summary><b>Directory Object Application</b> (44 operations)</summary>

- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application
- Get the items of type microsoft graph application in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph application

</details>

<details>
<summary><b>Directory Object Device</b> (44 operations)</summary>

- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device
- Get the items of type microsoft graph device in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph device

</details>

<details>
<summary><b>Directory Object Group</b> (44 operations)</summary>

- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group
- Get the items of type microsoft graph group in the microsoft graph directoryObject collection
- Get the item of type microsoft graph directoryObject as microsoft graph group

</details>

<details>
<summary><b>Contacts Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Contacts Functions</b> (1 operations)</summary>

- Get Invoke function delta

</details>

<details>
<summary><b>Contracts Contract</b> (5 operations)</summary>

- Get List contracts
- Post Add new entity to contracts
- Delete entity from contracts
- Get Contract
- Patch Update entity in contracts

</details>

<details>
<summary><b>Contracts Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Data Policy Operations Data Policy Operation</b> (5 operations)</summary>

- Get dataPolicyOperation
- Post Add new entity to dataPolicyOperations
- Delete entity from dataPolicyOperations
- Get dataPolicyOperation
- Patch Update entity in dataPolicyOperations

</details>

<details>
<summary><b>Device App Management Device App Management</b> (2 operations)</summary>

- Get deviceAppManagement
- Patch Update deviceAppManagement

</details>

<details>
<summary><b>Device App Management Android Managed App Protection</b> (13 operations)</summary>

- Get androidManagedAppProtections from deviceAppManagement
- Post Create new navigation property to androidManagedAppProtections for deviceAppManagement
- Delete navigation property androidManagedAppProtections for deviceAppManagement
- Get androidManagedAppProtections from deviceAppManagement
- Patch Update the navigation property androidManagedAppProtections in deviceAppManagement
- Get apps from deviceAppManagement
- Post Create new navigation property to apps for deviceAppManagement
- Delete navigation property apps for deviceAppManagement
- Get apps from deviceAppManagement
- Patch Update the navigation property apps in deviceAppManagement
- Delete navigation property deploymentSummary for deviceAppManagement
- Get deploymentSummary from deviceAppManagement
- Patch Update the navigation property deploymentSummary in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Default Managed App Protection</b> (13 operations)</summary>

- Get defaultManagedAppProtections from deviceAppManagement
- Post Create new navigation property to defaultManagedAppProtections for deviceAppManagement
- Delete navigation property defaultManagedAppProtections for deviceAppManagement
- Get defaultManagedAppProtections from deviceAppManagement
- Patch Update the navigation property defaultManagedAppProtections in deviceAppManagement
- Get apps from deviceAppManagement
- Post Create new navigation property to apps for deviceAppManagement
- Delete navigation property apps for deviceAppManagement
- Get apps from deviceAppManagement
- Patch Update the navigation property apps in deviceAppManagement
- Delete navigation property deploymentSummary for deviceAppManagement
- Get deploymentSummary from deviceAppManagement
- Patch Update the navigation property deploymentSummary in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Ios Managed App Protection</b> (13 operations)</summary>

- Get iosManagedAppProtections from deviceAppManagement
- Post Create new navigation property to iosManagedAppProtections for deviceAppManagement
- Delete navigation property iosManagedAppProtections for deviceAppManagement
- Get iosManagedAppProtections from deviceAppManagement
- Patch Update the navigation property iosManagedAppProtections in deviceAppManagement
- Get apps from deviceAppManagement
- Post Create new navigation property to apps for deviceAppManagement
- Delete navigation property apps for deviceAppManagement
- Get apps from deviceAppManagement
- Patch Update the navigation property apps in deviceAppManagement
- Delete navigation property deploymentSummary for deviceAppManagement
- Get deploymentSummary from deviceAppManagement
- Patch Update the navigation property deploymentSummary in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Managed App Policy</b> (5 operations)</summary>

- Get managedAppPolicies from deviceAppManagement
- Post Create new navigation property to managedAppPolicies for deviceAppManagement
- Delete navigation property managedAppPolicies for deviceAppManagement
- Get managedAppPolicies from deviceAppManagement
- Patch Update the navigation property managedAppPolicies in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Actions</b> (10 operations)</summary>

- Post Invoke action targetApps
- Post Invoke action targetApps
- Post Invoke action targetApps
- Post Invoke action assign
- Post Invoke action syncMicrosoftStoreForBusinessApps
- Post Invoke action assign
- Post Invoke action assign
- Post Invoke action assign
- Post Invoke action targetApps
- Post Invoke action syncLicenses

</details>

<details>
<summary><b>Device App Management Managed App Registration</b> (20 operations)</summary>

- Get managedAppRegistrations from deviceAppManagement
- Post Create new navigation property to managedAppRegistrations for deviceAppManagement
- Delete navigation property managedAppRegistrations for deviceAppManagement
- Get managedAppRegistrations from deviceAppManagement
- Patch Update the navigation property managedAppRegistrations in deviceAppManagement
- Get appliedPolicies from deviceAppManagement
- Post Create new navigation property to appliedPolicies for deviceAppManagement
- Delete navigation property appliedPolicies for deviceAppManagement
- Get appliedPolicies from deviceAppManagement
- Patch Update the navigation property appliedPolicies in deviceAppManagement
- Get intendedPolicies from deviceAppManagement
- Post Create new navigation property to intendedPolicies for deviceAppManagement
- Delete navigation property intendedPolicies for deviceAppManagement
- Get intendedPolicies from deviceAppManagement
- Patch Update the navigation property intendedPolicies in deviceAppManagement
- Get operations from deviceAppManagement
- Post Create new navigation property to operations for deviceAppManagement
- Delete navigation property operations for deviceAppManagement
- Get operations from deviceAppManagement
- Patch Update the navigation property operations in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Functions</b> (1 operations)</summary>

- Get Invoke function getUserIdsWithFlaggedAppRegistration

</details>

<details>
<summary><b>Device App Management Managed App Status</b> (5 operations)</summary>

- Get managedAppStatuses from deviceAppManagement
- Post Create new navigation property to managedAppStatuses for deviceAppManagement
- Delete navigation property managedAppStatuses for deviceAppManagement
- Get managedAppStatuses from deviceAppManagement
- Patch Update the navigation property managedAppStatuses in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Managed E Book</b> (28 operations)</summary>

- Get managedEBooks from deviceAppManagement
- Post Create new navigation property to managedEBooks for deviceAppManagement
- Delete navigation property managedEBooks for deviceAppManagement
- Get managedEBooks from deviceAppManagement
- Patch Update the navigation property managedEBooks in deviceAppManagement
- Get assignments from deviceAppManagement
- Post Create new navigation property to assignments for deviceAppManagement
- Delete navigation property assignments for deviceAppManagement
- Get assignments from deviceAppManagement
- Patch Update the navigation property assignments in deviceAppManagement
- Get deviceStates from deviceAppManagement
- Post Create new navigation property to deviceStates for deviceAppManagement
- Delete navigation property deviceStates for deviceAppManagement
- Get deviceStates from deviceAppManagement
- Patch Update the navigation property deviceStates in deviceAppManagement
- Delete navigation property installSummary for deviceAppManagement
- Get installSummary from deviceAppManagement
- Patch Update the navigation property installSummary in deviceAppManagement
- Get userStateSummary from deviceAppManagement
- Post Create new navigation property to userStateSummary for deviceAppManagement
- Delete navigation property userStateSummary for deviceAppManagement
- Get userStateSummary from deviceAppManagement
- Patch Update the navigation property userStateSummary in deviceAppManagement
- Get deviceStates from deviceAppManagement
- Post Create new navigation property to deviceStates for deviceAppManagement
- Delete navigation property deviceStates for deviceAppManagement
- Get deviceStates from deviceAppManagement
- Patch Update the navigation property deviceStates in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Mdm Windows Information Protection Policy</b> (5 operations)</summary>

- Get mdmWindowsInformationProtectionPolicies from deviceAppManagement
- Post Create new navigation property to mdmWindowsInformationProtectionPolicies for deviceAppManagement
- Delete navigation property mdmWindowsInformationProtectionPolicies for deviceAppManagement
- Get mdmWindowsInformationProtectionPolicies from deviceAppManagement
- Patch Update the navigation property mdmWindowsInformationProtectionPolicies in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Mobile App Category</b> (5 operations)</summary>

- Get mobileAppCategories from deviceAppManagement
- Post Create new navigation property to mobileAppCategories for deviceAppManagement
- Delete navigation property mobileAppCategories for deviceAppManagement
- Get mobileAppCategories from deviceAppManagement
- Patch Update the navigation property mobileAppCategories in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Managed Device Mobile App Configuration</b> (26 operations)</summary>

- Get mobileAppConfigurations from deviceAppManagement
- Post Create new navigation property to mobileAppConfigurations for deviceAppManagement
- Delete navigation property mobileAppConfigurations for deviceAppManagement
- Get mobileAppConfigurations from deviceAppManagement
- Patch Update the navigation property mobileAppConfigurations in deviceAppManagement
- Get assignments from deviceAppManagement
- Post Create new navigation property to assignments for deviceAppManagement
- Delete navigation property assignments for deviceAppManagement
- Get assignments from deviceAppManagement
- Patch Update the navigation property assignments in deviceAppManagement
- Delete navigation property deviceStatusSummary for deviceAppManagement
- Get deviceStatusSummary from deviceAppManagement
- Patch Update the navigation property deviceStatusSummary in deviceAppManagement
- Get deviceStatuses from deviceAppManagement
- Post Create new navigation property to deviceStatuses for deviceAppManagement
- Delete navigation property deviceStatuses for deviceAppManagement
- Get deviceStatuses from deviceAppManagement
- Patch Update the navigation property deviceStatuses in deviceAppManagement
- Delete navigation property userStatusSummary for deviceAppManagement
- Get userStatusSummary from deviceAppManagement
- Patch Update the navigation property userStatusSummary in deviceAppManagement
- Get userStatuses from deviceAppManagement
- Post Create new navigation property to userStatuses for deviceAppManagement
- Delete navigation property userStatuses for deviceAppManagement
- Get userStatuses from deviceAppManagement
- Patch Update the navigation property userStatuses in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Mobile App</b> (12 operations)</summary>

- Get mobileApps from deviceAppManagement
- Post Create new navigation property to mobileApps for deviceAppManagement
- Delete navigation property mobileApps for deviceAppManagement
- Get mobileApps from deviceAppManagement
- Patch Update the navigation property mobileApps in deviceAppManagement
- Get assignments from deviceAppManagement
- Post Create new navigation property to assignments for deviceAppManagement
- Delete navigation property assignments for deviceAppManagement
- Get assignments from deviceAppManagement
- Patch Update the navigation property assignments in deviceAppManagement
- Get categories from deviceAppManagement
- Get categories from deviceAppManagement

</details>

<details>
<summary><b>Mobile App Managed Mobile Lob App</b> (2 operations)</summary>

- Get the items of type microsoft graph managedMobileLobApp in the microsoft graph mobileApp collection
- Get the item of type microsoft graph mobileApp as microsoft graph managedMobileLobApp

</details>

<details>
<summary><b>Mobile App Mobile Lob App</b> (2 operations)</summary>

- Get the items of type microsoft graph mobileLobApp in the microsoft graph mobileApp collection
- Get the item of type microsoft graph mobileApp as microsoft graph mobileLobApp

</details>

<details>
<summary><b>Device App Management Targeted Managed App Configuration</b> (18 operations)</summary>

- Get targetedManagedAppConfigurations from deviceAppManagement
- Post Create new navigation property to targetedManagedAppConfigurations for deviceAppManagement
- Delete navigation property targetedManagedAppConfigurations for deviceAppManagement
- Get targetedManagedAppConfigurations from deviceAppManagement
- Patch Update the navigation property targetedManagedAppConfigurations in deviceAppManagement
- Get apps from deviceAppManagement
- Post Create new navigation property to apps for deviceAppManagement
- Delete navigation property apps for deviceAppManagement
- Get apps from deviceAppManagement
- Patch Update the navigation property apps in deviceAppManagement
- Get assignments from deviceAppManagement
- Post Create new navigation property to assignments for deviceAppManagement
- Delete navigation property assignments for deviceAppManagement
- Get assignments from deviceAppManagement
- Patch Update the navigation property assignments in deviceAppManagement
- Delete navigation property deploymentSummary for deviceAppManagement
- Get deploymentSummary from deviceAppManagement
- Patch Update the navigation property deploymentSummary in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Vpp Token</b> (5 operations)</summary>

- Get vppTokens from deviceAppManagement
- Post Create new navigation property to vppTokens for deviceAppManagement
- Delete navigation property vppTokens for deviceAppManagement
- Get vppTokens from deviceAppManagement
- Patch Update the navigation property vppTokens in deviceAppManagement

</details>

<details>
<summary><b>Device App Management Windows Information Protection Policy</b> (5 operations)</summary>

- Get windowsInformationProtectionPolicies from deviceAppManagement
- Post Create new navigation property to windowsInformationProtectionPolicies for deviceAppManagement
- Delete navigation property windowsInformationProtectionPolicies for deviceAppManagement
- Get windowsInformationProtectionPolicies from deviceAppManagement
- Patch Update the navigation property windowsInformationProtectionPolicies in deviceAppManagement

</details>

<details>
<summary><b>Device Management Device Management</b> (2 operations)</summary>

- Get deviceManagement
- Patch Update deviceManagement

</details>

<details>
<summary><b>Device Management Apple Push Notification Certificate</b> (3 operations)</summary>

- Delete navigation property applePushNotificationCertificate for deviceManagement
- Get applePushNotificationCertificate from deviceManagement
- Patch Update the navigation property applePushNotificationCertificate in deviceManagement

</details>

<details>
<summary><b>Device Management Functions</b> (6 operations)</summary>

- Get Invoke function downloadApplePushNotificationCertificateSigningRequest
- Get Invoke function getAuditActivityTypes
- Get Invoke function getAuditCategories
- Get Invoke function getOmaSettingPlainTextValue
- Get Invoke function getEffectivePermissions
- Get Invoke function verifyWindowsEnrollmentAutoDiscovery

</details>

<details>
<summary><b>Device Management Audit Event</b> (5 operations)</summary>

- Get auditEvents from deviceManagement
- Post Create new navigation property to auditEvents for deviceManagement
- Delete navigation property auditEvents for deviceManagement
- Get auditEvents from deviceManagement
- Patch Update the navigation property auditEvents in deviceManagement

</details>

<details>
<summary><b>Device Management Compliance Management Partner</b> (5 operations)</summary>

- Get complianceManagementPartners from deviceManagement
- Post Create new navigation property to complianceManagementPartners for deviceManagement
- Delete navigation property complianceManagementPartners for deviceManagement
- Get complianceManagementPartners from deviceManagement
- Patch Update the navigation property complianceManagementPartners in deviceManagement

</details>

<details>
<summary><b>Device Management On Premises Conditional Access Settings</b> (3 operations)</summary>

- Delete navigation property conditionalAccessSettings for deviceManagement
- Get conditionalAccessSettings from deviceManagement
- Patch Update the navigation property conditionalAccessSettings in deviceManagement

</details>

<details>
<summary><b>Device Management Detected App</b> (7 operations)</summary>

- Get detectedApps from deviceManagement
- Post Create new navigation property to detectedApps for deviceManagement
- Delete navigation property detectedApps for deviceManagement
- Get detectedApps from deviceManagement
- Patch Update the navigation property detectedApps in deviceManagement
- Get managedDevices from deviceManagement
- Get managedDevices from deviceManagement

</details>

<details>
<summary><b>Device Management Device Category</b> (5 operations)</summary>

- Get deviceCategories from deviceManagement
- Post Create new navigation property to deviceCategories for deviceManagement
- Delete navigation property deviceCategories for deviceManagement
- Get deviceCategories from deviceManagement
- Patch Update the navigation property deviceCategories in deviceManagement

</details>

<details>
<summary><b>Device Management Device Compliance Policy</b> (41 operations)</summary>

- Get deviceCompliancePolicies from deviceManagement
- Post Create new navigation property to deviceCompliancePolicies for deviceManagement
- Delete navigation property deviceCompliancePolicies for deviceManagement
- Get deviceCompliancePolicies from deviceManagement
- Patch Update the navigation property deviceCompliancePolicies in deviceManagement
- Get assignments from deviceManagement
- Post Create new navigation property to assignments for deviceManagement
- Delete navigation property assignments for deviceManagement
- Get assignments from deviceManagement
- Patch Update the navigation property assignments in deviceManagement
- Get deviceSettingStateSummaries from deviceManagement
- Post Create new navigation property to deviceSettingStateSummaries for deviceManagement
- Delete navigation property deviceSettingStateSummaries for deviceManagement
- Get deviceSettingStateSummaries from deviceManagement
- Patch Update the navigation property deviceSettingStateSummaries in deviceManagement
- Delete navigation property deviceStatusOverview for deviceManagement
- Get deviceStatusOverview from deviceManagement
- Patch Update the navigation property deviceStatusOverview in deviceManagement
- Get deviceStatuses from deviceManagement
- Post Create new navigation property to deviceStatuses for deviceManagement
- Delete navigation property deviceStatuses for deviceManagement
- Get deviceStatuses from deviceManagement
- Patch Update the navigation property deviceStatuses in deviceManagement
- Get scheduledActionsForRule from deviceManagement
- Post Create new navigation property to scheduledActionsForRule for deviceManagement
- Delete navigation property scheduledActionsForRule for deviceManagement
- Get scheduledActionsForRule from deviceManagement
- Patch Update the navigation property scheduledActionsForRule in deviceManagement
- Get scheduledActionConfigurations from deviceManagement
- Post Create new navigation property to scheduledActionConfigurations for deviceManagement
- Delete navigation property scheduledActionConfigurations for deviceManagement
- Get scheduledActionConfigurations from deviceManagement
- Patch Update the navigation property scheduledActionConfigurations in deviceManagement
- Delete navigation property userStatusOverview for deviceManagement
- Get userStatusOverview from deviceManagement
- Patch Update the navigation property userStatusOverview in deviceManagement
- Get userStatuses from deviceManagement
- Post Create new navigation property to userStatuses for deviceManagement
- Delete navigation property userStatuses for deviceManagement
- Get userStatuses from deviceManagement
- Patch Update the navigation property userStatuses in deviceManagement

</details>

<details>
<summary><b>Device Management Actions</b> (50 operations)</summary>

- Post Invoke action assign
- Post Invoke action scheduleActionsForRules
- Post Invoke action assign
- Post Invoke action assign
- Post Invoke action setPriority
- Post Invoke action terminate
- Post Invoke action sync
- Post Invoke action import
- Post Invoke action bypassActivationLock
- Post Invoke action cleanWindowsDevice
- Post Invoke action deleteUserFromSharedAppleDevice
- Post Invoke action disableLostMode
- Post Invoke action locateDevice
- Post Invoke action logoutSharedAppleDeviceActiveUser
- Post Invoke action rebootNow
- Post Invoke action recoverPasscode
- Post Invoke action remoteLock
- Post Invoke action requestRemoteAssistance
- Post Invoke action resetPasscode
- Post Invoke action retire
- Post Invoke action shutDown
- Post Invoke action syncDevice
- Post Invoke action updateWindowsDeviceAccount
- Post Invoke action windowsDefenderScan
- Post Invoke action windowsDefenderUpdateSignatures
- Post Invoke action wipe
- Post Invoke action sendTestMessage
- Post Invoke action beginOnboarding
- Post Invoke action disconnect
- Post Invoke action getCachedReport
- Post Invoke action getCompliancePolicyNonComplianceReport
- Post Invoke action getCompliancePolicyNonComplianceSummaryReport
- Post Invoke action getComplianceSettingNonComplianceReport
- Post Invoke action getConfigurationPolicyNonComplianceReport
- Post Invoke action getConfigurationPolicyNonComplianceSummaryReport
- Post Invoke action getConfigurationSettingNonComplianceReport
- Post Invoke action getDeviceManagementIntentPerSettingContributingProfiles
- Post Invoke action getDeviceManagementIntentSettingsReport
- Post Invoke action getDeviceNonComplianceReport
- Post Invoke action getDevicesWithoutCompliancePolicyReport
- Post Invoke action getHistoricalReport
- Post Invoke action getNoncompliantDevicesAndSettingsReport
- Post Invoke action getPolicyNonComplianceMetadata
- Post Invoke action getPolicyNonComplianceReport
- Post Invoke action getPolicyNonComplianceSummaryReport
- Post Invoke action getReportFilters
- Post Invoke action getSettingNonComplianceReport
- Post Invoke action assignUserToDevice
- Post Invoke action unassignUserFromDevice
- Post Invoke action updateDeviceProperties

</details>

<details>
<summary><b>Device Management Device Compliance Policy Device State Summary</b> (3 operations)</summary>

- Delete navigation property deviceCompliancePolicyDeviceStateSummary for deviceManagement
- Get deviceCompliancePolicyDeviceStateSummary from deviceManagement
- Patch Update the navigation property deviceCompliancePolicyDeviceStateSummary in deviceManagement

</details>

<details>
<summary><b>Device Management Device Compliance Policy Setting State Summary</b> (10 operations)</summary>

- Get deviceCompliancePolicySettingStateSummaries from deviceManagement
- Post Create new navigation property to deviceCompliancePolicySettingStateSummaries for deviceManagement
- Delete navigation property deviceCompliancePolicySettingStateSummaries for deviceManagement
- Get deviceCompliancePolicySettingStateSummaries from deviceManagement
- Patch Update the navigation property deviceCompliancePolicySettingStateSummaries in deviceManagement
- Get deviceComplianceSettingStates from deviceManagement
- Post Create new navigation property to deviceComplianceSettingStates for deviceManagement
- Delete navigation property deviceComplianceSettingStates for deviceManagement
- Get deviceComplianceSettingStates from deviceManagement
- Patch Update the navigation property deviceComplianceSettingStates in deviceManagement

</details>

<details>
<summary><b>Device Management Device Configuration Device State Summary</b> (3 operations)</summary>

- Delete navigation property deviceConfigurationDeviceStateSummaries for deviceManagement
- Get deviceConfigurationDeviceStateSummaries from deviceManagement
- Patch Update the navigation property deviceConfigurationDeviceStateSummaries in deviceManagement

</details>

<details>
<summary><b>Device Management Device Configuration</b> (31 operations)</summary>

- Get deviceConfigurations from deviceManagement
- Post Create new navigation property to deviceConfigurations for deviceManagement
- Delete navigation property deviceConfigurations for deviceManagement
- Get deviceConfigurations from deviceManagement
- Patch Update the navigation property deviceConfigurations in deviceManagement
- Get assignments from deviceManagement
- Post Create new navigation property to assignments for deviceManagement
- Delete navigation property assignments for deviceManagement
- Get assignments from deviceManagement
- Patch Update the navigation property assignments in deviceManagement
- Get deviceSettingStateSummaries from deviceManagement
- Post Create new navigation property to deviceSettingStateSummaries for deviceManagement
- Delete navigation property deviceSettingStateSummaries for deviceManagement
- Get deviceSettingStateSummaries from deviceManagement
- Patch Update the navigation property deviceSettingStateSummaries in deviceManagement
- Delete navigation property deviceStatusOverview for deviceManagement
- Get deviceStatusOverview from deviceManagement
- Patch Update the navigation property deviceStatusOverview in deviceManagement
- Get deviceStatuses from deviceManagement
- Post Create new navigation property to deviceStatuses for deviceManagement
- Delete navigation property deviceStatuses for deviceManagement
- Get deviceStatuses from deviceManagement
- Patch Update the navigation property deviceStatuses in deviceManagement
- Delete navigation property userStatusOverview for deviceManagement
- Get userStatusOverview from deviceManagement
- Patch Update the navigation property userStatusOverview in deviceManagement
- Get userStatuses from deviceManagement
- Post Create new navigation property to userStatuses for deviceManagement
- Delete navigation property userStatuses for deviceManagement
- Get userStatuses from deviceManagement
- Patch Update the navigation property userStatuses in deviceManagement

</details>

<details>
<summary><b>Device Management Device Enrollment Configuration</b> (10 operations)</summary>

- Get deviceEnrollmentConfigurations from deviceManagement
- Post Create new navigation property to deviceEnrollmentConfigurations for deviceManagement
- Delete navigation property deviceEnrollmentConfigurations for deviceManagement
- Get deviceEnrollmentConfigurations from deviceManagement
- Patch Update the navigation property deviceEnrollmentConfigurations in deviceManagement
- Get assignments from deviceManagement
- Post Create new navigation property to assignments for deviceManagement
- Delete navigation property assignments for deviceManagement
- Get assignments from deviceManagement
- Patch Update the navigation property assignments in deviceManagement

</details>

<details>
<summary><b>Device Management Device Management Partner</b> (5 operations)</summary>

- Get deviceManagementPartners from deviceManagement
- Post Create new navigation property to deviceManagementPartners for deviceManagement
- Delete navigation property deviceManagementPartners for deviceManagement
- Get deviceManagementPartners from deviceManagement
- Patch Update the navigation property deviceManagementPartners in deviceManagement

</details>

<details>
<summary><b>Device Management Device Management Exchange Connector</b> (5 operations)</summary>

- Get exchangeConnectors from deviceManagement
- Post Create new navigation property to exchangeConnectors for deviceManagement
- Delete navigation property exchangeConnectors for deviceManagement
- Get exchangeConnectors from deviceManagement
- Patch Update the navigation property exchangeConnectors in deviceManagement

</details>

<details>
<summary><b>Device Management Imported Windows Autopilot Device Identity</b> (5 operations)</summary>

- Get importedWindowsAutopilotDeviceIdentities from deviceManagement
- Post Create new navigation property to importedWindowsAutopilotDeviceIdentities for deviceManagement
- Delete navigation property importedWindowsAutopilotDeviceIdentities for deviceManagement
- Get importedWindowsAutopilotDeviceIdentities from deviceManagement
- Patch Update the navigation property importedWindowsAutopilotDeviceIdentities in deviceManagement

</details>

<details>
<summary><b>Device Management Ios Update Device Status</b> (5 operations)</summary>

- Get iosUpdateStatuses from deviceManagement
- Post Create new navigation property to iosUpdateStatuses for deviceManagement
- Delete navigation property iosUpdateStatuses for deviceManagement
- Get iosUpdateStatuses from deviceManagement
- Patch Update the navigation property iosUpdateStatuses in deviceManagement

</details>

<details>
<summary><b>Device Management Managed Device Overview</b> (1 operations)</summary>

- Get managedDeviceOverview from deviceManagement

</details>

<details>
<summary><b>Device Management Managed Device</b> (19 operations)</summary>

- Get managedDevices from deviceManagement
- Post Create new navigation property to managedDevices for deviceManagement
- Delete navigation property managedDevices for deviceManagement
- Get managedDevices from deviceManagement
- Patch Update the navigation property managedDevices in deviceManagement
- Delete navigation property deviceCategory for deviceManagement
- Get deviceCategory from deviceManagement
- Patch Update the navigation property deviceCategory in deviceManagement
- Get deviceCompliancePolicyStates from deviceManagement
- Post Create new navigation property to deviceCompliancePolicyStates for deviceManagement
- Delete navigation property deviceCompliancePolicyStates for deviceManagement
- Get deviceCompliancePolicyStates from deviceManagement
- Patch Update the navigation property deviceCompliancePolicyStates in deviceManagement
- Get deviceConfigurationStates from deviceManagement
- Post Create new navigation property to deviceConfigurationStates for deviceManagement
- Delete navigation property deviceConfigurationStates for deviceManagement
- Get deviceConfigurationStates from deviceManagement
- Patch Update the navigation property deviceConfigurationStates in deviceManagement
- Get users from deviceManagement

</details>

<details>
<summary><b>Device Management Mobile Threat Defense Connector</b> (5 operations)</summary>

- Get mobileThreatDefenseConnectors from deviceManagement
- Post Create new navigation property to mobileThreatDefenseConnectors for deviceManagement
- Delete navigation property mobileThreatDefenseConnectors for deviceManagement
- Get mobileThreatDefenseConnectors from deviceManagement
- Patch Update the navigation property mobileThreatDefenseConnectors in deviceManagement

</details>

<details>
<summary><b>Device Management Notification Message Template</b> (10 operations)</summary>

- Get notificationMessageTemplates from deviceManagement
- Post Create new navigation property to notificationMessageTemplates for deviceManagement
- Delete navigation property notificationMessageTemplates for deviceManagement
- Get notificationMessageTemplates from deviceManagement
- Patch Update the navigation property notificationMessageTemplates in deviceManagement
- Get localizedNotificationMessages from deviceManagement
- Post Create new navigation property to localizedNotificationMessages for deviceManagement
- Delete navigation property localizedNotificationMessages for deviceManagement
- Get localizedNotificationMessages from deviceManagement
- Patch Update the navigation property localizedNotificationMessages in deviceManagement

</details>

<details>
<summary><b>Device Management Remote Assistance Partner</b> (5 operations)</summary>

- Get remoteAssistancePartners from deviceManagement
- Post Create new navigation property to remoteAssistancePartners for deviceManagement
- Delete navigation property remoteAssistancePartners for deviceManagement
- Get remoteAssistancePartners from deviceManagement
- Patch Update the navigation property remoteAssistancePartners in deviceManagement

</details>

<details>
<summary><b>Device Management Device Management Reports</b> (8 operations)</summary>

- Delete navigation property reports for deviceManagement
- Get reports from deviceManagement
- Patch Update the navigation property reports in deviceManagement
- Get exportJobs from deviceManagement
- Post Create new navigation property to exportJobs for deviceManagement
- Delete navigation property exportJobs for deviceManagement
- Get exportJobs from deviceManagement
- Patch Update the navigation property exportJobs in deviceManagement

</details>

<details>
<summary><b>Device Management Resource Operation</b> (5 operations)</summary>

- Get resourceOperations from deviceManagement
- Post Create new navigation property to resourceOperations for deviceManagement
- Delete navigation property resourceOperations for deviceManagement
- Get resourceOperations from deviceManagement
- Patch Update the navigation property resourceOperations in deviceManagement

</details>

<details>
<summary><b>Device Management Device And App Management Role Assignment</b> (5 operations)</summary>

- Get roleAssignments from deviceManagement
- Post Create new navigation property to roleAssignments for deviceManagement
- Delete navigation property roleAssignments for deviceManagement
- Get roleAssignments from deviceManagement
- Patch Update the navigation property roleAssignments in deviceManagement

</details>

<details>
<summary><b>Device Management Role Definition</b> (11 operations)</summary>

- Get roleDefinitions from deviceManagement
- Post Create new navigation property to roleDefinitions for deviceManagement
- Delete navigation property roleDefinitions for deviceManagement
- Get roleDefinitions from deviceManagement
- Patch Update the navigation property roleDefinitions in deviceManagement
- Get roleAssignments from deviceManagement
- Post Create new navigation property to roleAssignments for deviceManagement
- Delete navigation property roleAssignments for deviceManagement
- Get roleAssignments from deviceManagement
- Patch Update the navigation property roleAssignments in deviceManagement
- Get roleDefinition from deviceManagement

</details>

<details>
<summary><b>Device Management Software Update Status Summary</b> (1 operations)</summary>

- Get softwareUpdateStatusSummary from deviceManagement

</details>

<details>
<summary><b>Device Management Telecom Expense Management Partner</b> (5 operations)</summary>

- Get telecomExpenseManagementPartners from deviceManagement
- Post Create new navigation property to telecomExpenseManagementPartners for deviceManagement
- Delete navigation property telecomExpenseManagementPartners for deviceManagement
- Get telecomExpenseManagementPartners from deviceManagement
- Patch Update the navigation property telecomExpenseManagementPartners in deviceManagement

</details>

<details>
<summary><b>Device Management Terms And Conditions</b> (16 operations)</summary>

- Get termsAndConditions from deviceManagement
- Post Create new navigation property to termsAndConditions for deviceManagement
- Delete navigation property termsAndConditions for deviceManagement
- Get termsAndConditions from deviceManagement
- Patch Update the navigation property termsAndConditions in deviceManagement
- Get acceptanceStatuses from deviceManagement
- Post Create new navigation property to acceptanceStatuses for deviceManagement
- Delete navigation property acceptanceStatuses for deviceManagement
- Get acceptanceStatuses from deviceManagement
- Patch Update the navigation property acceptanceStatuses in deviceManagement
- Get termsAndConditions from deviceManagement
- Get assignments from deviceManagement
- Post Create new navigation property to assignments for deviceManagement
- Delete navigation property assignments for deviceManagement
- Get assignments from deviceManagement
- Patch Update the navigation property assignments in deviceManagement

</details>

<details>
<summary><b>Device Management Device Management Troubleshooting Event</b> (5 operations)</summary>

- Get troubleshootingEvents from deviceManagement
- Post Create new navigation property to troubleshootingEvents for deviceManagement
- Delete navigation property troubleshootingEvents for deviceManagement
- Get troubleshootingEvents from deviceManagement
- Patch Update the navigation property troubleshootingEvents in deviceManagement

</details>

<details>
<summary><b>Device Management Windows Autopilot Device Identity</b> (5 operations)</summary>

- Get windowsAutopilotDeviceIdentities from deviceManagement
- Post Create new navigation property to windowsAutopilotDeviceIdentities for deviceManagement
- Delete navigation property windowsAutopilotDeviceIdentities for deviceManagement
- Get windowsAutopilotDeviceIdentities from deviceManagement
- Patch Update the navigation property windowsAutopilotDeviceIdentities in deviceManagement

</details>

<details>
<summary><b>Device Management Windows Information Protection App Learning Summary</b> (5 operations)</summary>

- Get windowsInformationProtectionAppLearningSummaries from deviceManagement
- Post Create new navigation property to windowsInformationProtectionAppLearningSummaries for deviceManagement
- Delete navigation property windowsInformationProtectionAppLearningSummaries for deviceManagement
- Get windowsInformationProtectionAppLearningSummaries from deviceManagement
- Patch Update the navigation property windowsInformationProtectionAppLearningSummaries in deviceManagement

</details>

<details>
<summary><b>Device Management Windows Information Protection Network Learning Summary</b> (5 operations)</summary>

- Get windowsInformationProtectionNetworkLearningSummaries from deviceManagement
- Post Create new navigation property to windowsInformationProtectionNetworkLearningSummaries for deviceManagement
- Delete navigation property windowsInformationProtectionNetworkLearningSummaries for deviceManagement
- Get windowsInformationProtectionNetworkLearningSummaries from deviceManagement
- Patch Update the navigation property windowsInformationProtectionNetworkLearningSummaries in deviceManagement

</details>

<details>
<summary><b>Devices Device</b> (5 operations)</summary>

- Get List devices
- Post Create device
- Delete device
- Get device
- Patch Update device

</details>

<details>
<summary><b>Devices Extension</b> (5 operations)</summary>

- Get extensions from devices
- Post Create new navigation property to extensions for devices
- Delete navigation property extensions for devices
- Get extensions from devices
- Patch Update the navigation property extensions in devices

</details>

<details>
<summary><b>Devices Directory Object</b> (10 operations)</summary>

- Get memberOf from devices
- Get memberOf from devices
- Get registeredOwners from devices
- Get ref of registeredOwners from devices
- Post Create new navigation property ref to registeredOwners for devices
- Delete ref of navigation property registeredOwners for devices
- Get registeredUsers from devices
- Get registeredUsers from devices
- Get transitiveMemberOf from devices
- Get transitiveMemberOf from devices

</details>

<details>
<summary><b>Devices Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Devices Functions</b> (1 operations)</summary>

- Get Invoke function delta

</details>

<details>
<summary><b>Directory Directory</b> (2 operations)</summary>

- Get directory
- Patch Update directory

</details>

<details>
<summary><b>Directory Administrative Unit</b> (19 operations)</summary>

- Get List administrativeUnits
- Post Create administrativeUnit
- Delete navigation property administrativeUnits for directory
- Get administrativeUnits from directory
- Patch Update the navigation property administrativeUnits in directory
- Get extensions from directory
- Post Create new navigation property to extensions for directory
- Delete navigation property extensions for directory
- Get extensions from directory
- Patch Update the navigation property extensions in directory
- Get members from directory
- Get ref of members from directory
- Post Add a member
- Delete ref of navigation property members for directory
- Get List scopedRoleMembers
- Post Add a scopedRoleMember
- Delete navigation property scopedRoleMembers for directory
- Get scopedRoleMembers from directory
- Patch Update the navigation property scopedRoleMembers in directory

</details>

<details>
<summary><b>Directory Functions</b> (2 operations)</summary>

- Get Invoke function delta
- Get Invoke function availableProviderTypes

</details>

<details>
<summary><b>Directory Directory Object</b> (5 operations)</summary>

- Get deletedItems from directory
- Post Create new navigation property to deletedItems for directory
- Delete navigation property deletedItems for directory
- Get deletedItems from directory
- Patch Update the navigation property deletedItems in directory

</details>

<details>
<summary><b>Directory Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Directory Identity Provider Base</b> (5 operations)</summary>

- Get federationConfigurations from directory
- Post Create new navigation property to federationConfigurations for directory
- Delete navigation property federationConfigurations for directory
- Get federationConfigurations from directory
- Patch Update the navigation property federationConfigurations in directory

</details>

<details>
<summary><b>Directory Objects Directory Object</b> (5 operations)</summary>

- Get entities from directoryObjects
- Post Add new entity to directoryObjects
- Delete directoryObject
- Get directoryObject
- Patch Update entity in directoryObjects

</details>

<details>
<summary><b>Directory Objects Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Directory Roles Directory Role</b> (5 operations)</summary>

- Get List directoryRoles
- Post Activate directoryRole
- Delete entity from directoryRoles
- Get directoryRole
- Patch Update entity in directoryRoles

</details>

<details>
<summary><b>Directory Roles Directory Object</b> (4 operations)</summary>

- Get members from directoryRoles
- Get ref of members from directoryRoles
- Post Create new navigation property ref to members for directoryRoles
- Delete ref of navigation property members for directoryRoles

</details>

<details>
<summary><b>Directory Roles Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Directory Roles Scoped Role Membership</b> (5 operations)</summary>

- Get List scopedMembers for a directory role
- Post Create new navigation property to scopedMembers for directoryRoles
- Delete navigation property scopedMembers for directoryRoles
- Get scopedMembers from directoryRoles
- Patch Update the navigation property scopedMembers in directoryRoles

</details>

<details>
<summary><b>Directory Roles Functions</b> (1 operations)</summary>

- Get Invoke function delta

</details>

<details>
<summary><b>Directory Role Templates Directory Role Template</b> (5 operations)</summary>

- Get List directoryRoleTemplates
- Post Add new entity to directoryRoleTemplates
- Delete entity from directoryRoleTemplates
- Get directoryRoleTemplate
- Patch Update entity in directoryRoleTemplates

</details>

<details>
<summary><b>Directory Role Templates Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Domain DNS Records Domain DNS Record</b> (5 operations)</summary>

- Get entities from domainDnsRecords
- Post Add new entity to domainDnsRecords
- Delete entity from domainDnsRecords
- Get entity from domainDnsRecords by key
- Patch Update entity in domainDnsRecords

</details>

<details>
<summary><b>Domains Domain</b> (5 operations)</summary>

- Get List domains
- Post Create domain
- Delete domain
- Get domain
- Patch Update domain

</details>

<details>
<summary><b>Domains Directory Object</b> (2 operations)</summary>

- Get List domainNameReferences
- Get domainNameReferences from domains

</details>

<details>
<summary><b>Domains Internal Domain Federation</b> (5 operations)</summary>

- Get federationConfiguration from domains
- Post Create federationConfiguration
- Delete navigation property federationConfiguration for domains
- Get federationConfiguration from domains
- Patch Update the navigation property federationConfiguration in domains

</details>

<details>
<summary><b>Domains Actions</b> (3 operations)</summary>

- Post Invoke action forceDelete
- Post Invoke action promote
- Post Invoke action verify

</details>

<details>
<summary><b>Domains Domain DNS Record</b> (10 operations)</summary>

- Get List serviceConfigurationRecords
- Post Create new navigation property to serviceConfigurationRecords for domains
- Delete navigation property serviceConfigurationRecords for domains
- Get serviceConfigurationRecords from domains
- Patch Update the navigation property serviceConfigurationRecords in domains
- Get List verificationDnsRecords
- Post Create new navigation property to verificationDnsRecords for domains
- Delete navigation property verificationDnsRecords for domains
- Get verificationDnsRecords from domains
- Patch Update the navigation property verificationDnsRecords in domains

</details>

<details>
<summary><b>Drives Drive</b> (5 operations)</summary>

- Get Drive
- Post Add new entity to drives
- Delete entity from drives
- Get Drive
- Patch Update entity in drives

</details>

<details>
<summary><b>Drives Drive Item</b> (358 operations)</summary>

- Get bundles from drives
- Get bundles from drives
- Get content for the navigation property bundles from drives
- Put Update content for the navigation property bundles in drives
- Get List followed items
- Get following from drives
- Get content for the navigation property following from drives
- Put Update content for the navigation property following in drives
- Get items from drives
- Post Create new navigation property to items for drives
- Delete navigation property items for drives
- Get items from drives
- Patch Update the navigation property items in drives
- Delete navigation property analytics for drives
- Get analytics from drives
- Patch Update the navigation property analytics in drives
- Get itemAnalytics
- Get itemActivityStats from drives
- Post Create new navigation property to itemActivityStats for drives
- Delete navigation property itemActivityStats for drives
- Get itemActivityStats from drives
- Patch Update the navigation property itemActivityStats in drives
- Get activities from drives
- Post Create new navigation property to activities for drives
- Delete navigation property activities for drives
- Get activities from drives
- Patch Update the navigation property activities in drives
- Get driveItem from drives
- Get content for the navigation property driveItem from drives
- Put Update content for the navigation property driveItem in drives
- Get lastSevenDays from drives
- Get List children of a driveItem
- Post Create new navigation property to children for drives
- Get children from drives
- Get content for the navigation property children from drives
- Put Update content for the navigation property children in drives
- Get content for the navigation property items from drives
- Put Update content for the navigation property items in drives
- Get listItem from drives
- Get List sharing permissions on a driveItem
- Post Create new navigation property to permissions for drives
- Delete navigation property permissions for drives
- Get permissions from drives
- Patch Update the navigation property permissions in drives
- Get subscriptions from drives
- Post Create new navigation property to subscriptions for drives
- Delete navigation property subscriptions for drives
- Get subscriptions from drives
- Patch Update the navigation property subscriptions in drives
- Get List thumbnails for a DriveItem
- Post Create new navigation property to thumbnails for drives
- Delete navigation property thumbnails for drives
- Get thumbnails from drives
- Patch Update the navigation property thumbnails in drives
- Get List versions of a driveItem
- Post Create new navigation property to versions for drives
- Delete navigation property versions for drives
- Get versions from drives
- Patch Update the navigation property versions in drives
- Get content for the navigation property versions from drives
- Put Update content for the navigation property versions in drives
- Delete navigation property workbook for drives
- Get workbook from drives
- Patch Update the navigation property workbook in drives
- Delete navigation property application for drives
- Get workbookApplication
- Patch Update the navigation property application in drives
- Get comments from drives
- Post Create new navigation property to comments for drives
- Delete navigation property comments for drives
- Get comments from drives
- Patch Update the navigation property comments in drives
- Get replies from drives
- Post Create new navigation property to replies for drives
- Delete navigation property replies for drives
- Get replies from drives
- Patch Update the navigation property replies in drives
- Delete navigation property functions for drives
- Get functions from drives
- Patch Update the navigation property functions in drives
- Get List NamedItemCollection
- Post Create new navigation property to names for drives
- Delete navigation property names for drives
- Get names from drives
- Patch Update the navigation property names in drives
- Get worksheet from drives
- Get operations from drives
- Post Create new navigation property to operations for drives
- Delete navigation property operations for drives
- Get operations from drives
- Patch Update the navigation property operations in drives
- Get List TableCollection
- Post Create new navigation property to tables for drives
- Delete navigation property tables for drives
- Get tables from drives
- Patch Update the navigation property tables in drives
- Get List TableColumnCollection
- Post Create TableColumn
- Delete navigation property columns for drives
- Get columns from drives
- Patch Update the navigation property columns in drives
- Delete navigation property filter for drives
- Get filter from drives
- Patch Update the navigation property filter in drives
- Get List TableRowCollection
- Post Create TableRow
- Delete navigation property rows for drives
- Get rows from drives
- Patch Update the navigation property rows in drives
- Delete navigation property sort for drives
- Get TableSort
- Patch Update the navigation property sort in drives
- Get worksheet from drives
- Get List WorksheetCollection
- Post Create new navigation property to worksheets for drives
- Delete navigation property worksheets for drives
- Get worksheets from drives
- Patch Update the navigation property worksheets in drives
- Get List ChartCollection
- Post Create Chart
- Delete navigation property charts for drives
- Get charts from drives
- Patch Update the navigation property charts in drives
- Delete navigation property axes for drives
- Get axes from drives
- Patch Update the navigation property axes in drives
- Delete navigation property categoryAxis for drives
- Get categoryAxis from drives
- Patch Update the navigation property categoryAxis in drives
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property font for drives
- Get ChartFont
- Patch Update chartfont
- Delete navigation property line for drives
- Get ChartLineFormat
- Patch Update chartlineformat
- Delete navigation property majorGridlines for drives
- Get majorGridlines from drives
- Patch Update the navigation property majorGridlines in drives
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property line for drives
- Get line from drives
- Patch Update the navigation property line in drives
- Delete navigation property minorGridlines for drives
- Get ChartGridlines
- Patch Update chartgridlines
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property line for drives
- Get line from drives
- Patch Update the navigation property line in drives
- Delete navigation property title for drives
- Get ChartAxisTitle
- Patch Update chartaxistitle
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property font for drives
- Get font from drives
- Patch Update the navigation property font in drives
- Delete navigation property seriesAxis for drives
- Get seriesAxis from drives
- Patch Update the navigation property seriesAxis in drives
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property font for drives
- Get ChartFont
- Patch Update chartfont
- Delete navigation property line for drives
- Get ChartLineFormat
- Patch Update chartlineformat
- Delete navigation property majorGridlines for drives
- Get majorGridlines from drives
- Patch Update the navigation property majorGridlines in drives
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property line for drives
- Get line from drives
- Patch Update the navigation property line in drives
- Delete navigation property minorGridlines for drives
- Get ChartGridlines
- Patch Update chartgridlines
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property line for drives
- Get line from drives
- Patch Update the navigation property line in drives
- Delete navigation property title for drives
- Get ChartAxisTitle
- Patch Update chartaxistitle
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property font for drives
- Get font from drives
- Patch Update the navigation property font in drives
- Delete navigation property valueAxis for drives
- Get ChartAxis
- Patch Update chartaxis
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property font for drives
- Get ChartFont
- Patch Update chartfont
- Delete navigation property line for drives
- Get ChartLineFormat
- Patch Update chartlineformat
- Delete navigation property majorGridlines for drives
- Get majorGridlines from drives
- Patch Update the navigation property majorGridlines in drives
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property line for drives
- Get line from drives
- Patch Update the navigation property line in drives
- Delete navigation property minorGridlines for drives
- Get ChartGridlines
- Patch Update chartgridlines
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property line for drives
- Get line from drives
- Patch Update the navigation property line in drives
- Delete navigation property title for drives
- Get ChartAxisTitle
- Patch Update chartaxistitle
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property font for drives
- Get font from drives
- Patch Update the navigation property font in drives
- Delete navigation property dataLabels for drives
- Get ChartDataLabels
- Patch Update chartdatalabels
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property fill for drives
- Get fill from drives
- Patch Update the navigation property fill in drives
- Delete navigation property font for drives
- Get font from drives
- Patch Update the navigation property font in drives
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property fill for drives
- Get fill from drives
- Patch Update the navigation property fill in drives
- Delete navigation property font for drives
- Get font from drives
- Patch Update the navigation property font in drives
- Delete navigation property legend for drives
- Get ChartLegend
- Patch Update chartlegend
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property fill for drives
- Get fill from drives
- Patch Update the navigation property fill in drives
- Delete navigation property font for drives
- Get font from drives
- Patch Update the navigation property font in drives
- Get List series
- Post Create ChartSeries
- Delete navigation property series for drives
- Get series from drives
- Patch Update the navigation property series in drives
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property fill for drives
- Get fill from drives
- Patch Update the navigation property fill in drives
- Delete navigation property line for drives
- Get line from drives
- Patch Update the navigation property line in drives
- Get List points
- Post Create ChartPoints
- Delete navigation property points for drives
- Get points from drives
- Patch Update the navigation property points in drives
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property fill for drives
- Get fill from drives
- Patch Update the navigation property fill in drives
- Delete navigation property title for drives
- Get ChartTitle
- Patch Update charttitle
- Delete navigation property format for drives
- Get format from drives
- Patch Update the navigation property format in drives
- Delete navigation property fill for drives
- Get fill from drives
- Patch Update the navigation property fill in drives
- Delete navigation property font for drives
- Get font from drives
- Patch Update the navigation property font in drives
- Get worksheet from drives
- Get List names
- Post Create new navigation property to names for drives
- Delete navigation property names for drives
- Get names from drives
- Patch Update the navigation property names in drives
- Get worksheet from drives
- Get List pivotTables
- Post Create new navigation property to pivotTables for drives
- Delete navigation property pivotTables for drives
- Get pivotTables from drives
- Patch Update the navigation property pivotTables in drives
- Get worksheet from drives
- Delete navigation property protection for drives
- Get WorksheetProtection
- Patch Update the navigation property protection in drives
- Get List tables
- Post Create new navigation property to tables for drives
- Delete navigation property tables for drives
- Get tables from drives
- Patch Update the navigation property tables in drives
- Get List TableColumnCollection
- Post Create TableColumn
- Delete navigation property columns for drives
- Get columns from drives
- Patch Update the navigation property columns in drives
- Delete navigation property filter for drives
- Get filter from drives
- Patch Update the navigation property filter in drives
- Get List TableRowCollection
- Post Create TableRow
- Delete navigation property rows for drives
- Get rows from drives
- Patch Update the navigation property rows in drives
- Delete navigation property sort for drives
- Get TableSort
- Patch Update the navigation property sort in drives
- Get worksheet from drives
- Get a driveItem resource
- Get content for the navigation property root from drives
- Put Update content for the navigation property root in drives
- Get special from drives
- Get special from drives
- Get content for the navigation property special from drives
- Put Update content for the navigation property special in drives

</details>

<details>
<summary><b>Drives Actions</b> (469 operations)</summary>

- Post Invoke action checkin
- Post Invoke action checkout
- Post Invoke action copy
- Post Invoke action createLink
- Post Invoke action createUploadSession
- Post Invoke action follow
- Post Invoke action invite
- Post Invoke action preview
- Post Invoke action restore
- Post Invoke action unfollow
- Post Invoke action validatePermission
- Post Invoke action grant
- Post Invoke action reauthorize
- Post Invoke action restoreVersion
- Post Invoke action calculate
- Post Invoke action abs
- Post Invoke action accrInt
- Post Invoke action accrIntM
- Post Invoke action acos
- Post Invoke action acosh
- Post Invoke action acot
- Post Invoke action acoth
- Post Invoke action amorDegrc
- Post Invoke action amorLinc
- Post Invoke action and
- Post Invoke action arabic
- Post Invoke action areas
- Post Invoke action asc
- Post Invoke action asin
- Post Invoke action asinh
- Post Invoke action atan
- Post Invoke action atan2
- Post Invoke action atanh
- Post Invoke action aveDev
- Post Invoke action average
- Post Invoke action averageA
- Post Invoke action averageIf
- Post Invoke action averageIfs
- Post Invoke action bahtText
- Post Invoke action base
- Post Invoke action besselI
- Post Invoke action besselJ
- Post Invoke action besselK
- Post Invoke action besselY
- Post Invoke action beta Dist
- Post Invoke action beta Inv
- Post Invoke action bin2Dec
- Post Invoke action bin2Hex
- Post Invoke action bin2Oct
- Post Invoke action binom Dist
- Post Invoke action binom Dist Range
- Post Invoke action binom Inv
- Post Invoke action bitand
- Post Invoke action bitlshift
- Post Invoke action bitor
- Post Invoke action bitrshift
- Post Invoke action bitxor
- Post Invoke action ceiling Math
- Post Invoke action ceiling Precise
- Post Invoke action char
- Post Invoke action chiSq Dist
- Post Invoke action chiSq Dist RT
- Post Invoke action chiSq Inv
- Post Invoke action chiSq Inv RT
- Post Invoke action choose
- Post Invoke action clean
- Post Invoke action code
- Post Invoke action columns
- Post Invoke action combin
- Post Invoke action combina
- Post Invoke action complex
- Post Invoke action concatenate
- Post Invoke action confidence Norm
- Post Invoke action confidence T
- Post Invoke action convert
- Post Invoke action cos
- Post Invoke action cosh
- Post Invoke action cot
- Post Invoke action coth
- Post Invoke action count
- Post Invoke action countA
- Post Invoke action countBlank
- Post Invoke action countIf
- Post Invoke action countIfs
- Post Invoke action coupDayBs
- Post Invoke action coupDays
- Post Invoke action coupDaysNc
- Post Invoke action coupNcd
- Post Invoke action coupNum
- Post Invoke action coupPcd
- Post Invoke action csc
- Post Invoke action csch
- Post Invoke action cumIPmt
- Post Invoke action cumPrinc
- Post Invoke action date
- Post Invoke action datevalue
- Post Invoke action daverage
- Post Invoke action day
- Post Invoke action days
- Post Invoke action days360
- Post Invoke action DB
- Post Invoke action dbcs
- Post Invoke action dcount
- Post Invoke action dcountA
- Post Invoke action ddb
- Post Invoke action dec2Bin
- Post Invoke action dec2Hex
- Post Invoke action dec2Oct
- Post Invoke action decimal
- Post Invoke action degrees
- Post Invoke action delta
- Post Invoke action devSq
- Post Invoke action dget
- Post Invoke action disc
- Post Invoke action dmax
- Post Invoke action dmin
- Post Invoke action dollar
- Post Invoke action dollarDe
- Post Invoke action dollarFr
- Post Invoke action dproduct
- Post Invoke action dstDev
- Post Invoke action dstDevP
- Post Invoke action dsum
- Post Invoke action duration
- Post Invoke action dvar
- Post Invoke action dvarP
- Post Invoke action ecma Ceiling
- Post Invoke action edate
- Post Invoke action effect
- Post Invoke action eoMonth
- Post Invoke action erf
- Post Invoke action erfC
- Post Invoke action erfC Precise
- Post Invoke action erf Precise
- Post Invoke action error Type
- Post Invoke action even
- Post Invoke action exact
- Post Invoke action exp
- Post Invoke action expon Dist
- Post Invoke action f Dist
- Post Invoke action f Dist RT
- Post Invoke action f Inv
- Post Invoke action f Inv RT
- Post Invoke action fact
- Post Invoke action factDouble
- Post Invoke action false
- Post Invoke action find
- Post Invoke action findB
- Post Invoke action fisher
- Post Invoke action fisherInv
- Post Invoke action fixed
- Post Invoke action floor Math
- Post Invoke action floor Precise
- Post Invoke action fv
- Post Invoke action fvschedule
- Post Invoke action gamma
- Post Invoke action gammaLn
- Post Invoke action gammaLn Precise
- Post Invoke action gamma Dist
- Post Invoke action gamma Inv
- Post Invoke action gauss
- Post Invoke action gcd
- Post Invoke action geStep
- Post Invoke action geoMean
- Post Invoke action harMean
- Post Invoke action hex2Bin
- Post Invoke action hex2Dec
- Post Invoke action hex2Oct
- Post Invoke action hlookup
- Post Invoke action hour
- Post Invoke action hypGeom Dist
- Post Invoke action hyperlink
- Post Invoke action if
- Post Invoke action imAbs
- Post Invoke action imArgument
- Post Invoke action imConjugate
- Post Invoke action imCos
- Post Invoke action imCosh
- Post Invoke action imCot
- Post Invoke action imCsc
- Post Invoke action imCsch
- Post Invoke action imDiv
- Post Invoke action imExp
- Post Invoke action imLn
- Post Invoke action imLog10
- Post Invoke action imLog2
- Post Invoke action imPower
- Post Invoke action imProduct
- Post Invoke action imReal
- Post Invoke action imSec
- Post Invoke action imSech
- Post Invoke action imSin
- Post Invoke action imSinh
- Post Invoke action imSqrt
- Post Invoke action imSub
- Post Invoke action imSum
- Post Invoke action imTan
- Post Invoke action imaginary
- Post Invoke action int
- Post Invoke action intRate
- Post Invoke action ipmt
- Post Invoke action irr
- Post Invoke action isErr
- Post Invoke action isError
- Post Invoke action isEven
- Post Invoke action isFormula
- Post Invoke action isLogical
- Post Invoke action isNA
- Post Invoke action isNonText
- Post Invoke action isNumber
- Post Invoke action isOdd
- Post Invoke action isText
- Post Invoke action isoWeekNum
- Post Invoke action iso Ceiling
- Post Invoke action ispmt
- Post Invoke action isref
- Post Invoke action kurt
- Post Invoke action large
- Post Invoke action lcm
- Post Invoke action left
- Post Invoke action leftb
- Post Invoke action len
- Post Invoke action lenb
- Post Invoke action ln
- Post Invoke action log
- Post Invoke action log10
- Post Invoke action logNorm Dist
- Post Invoke action logNorm Inv
- Post Invoke action lookup
- Post Invoke action lower
- Post Invoke action match
- Post Invoke action max
- Post Invoke action maxA
- Post Invoke action mduration
- Post Invoke action median
- Post Invoke action mid
- Post Invoke action midb
- Post Invoke action min
- Post Invoke action minA
- Post Invoke action minute
- Post Invoke action mirr
- Post Invoke action mod
- Post Invoke action month
- Post Invoke action mround
- Post Invoke action multiNomial
- Post Invoke action n
- Post Invoke action na
- Post Invoke action negBinom Dist
- Post Invoke action networkDays
- Post Invoke action networkDays Intl
- Post Invoke action nominal
- Post Invoke action norm Dist
- Post Invoke action norm Inv
- Post Invoke action norm S Dist
- Post Invoke action norm S Inv
- Post Invoke action not
- Post Invoke action now
- Post Invoke action nper
- Post Invoke action npv
- Post Invoke action numberValue
- Post Invoke action oct2Bin
- Post Invoke action oct2Dec
- Post Invoke action oct2Hex
- Post Invoke action odd
- Post Invoke action oddFPrice
- Post Invoke action oddFYield
- Post Invoke action oddLPrice
- Post Invoke action oddLYield
- Post Invoke action or
- Post Invoke action pduration
- Post Invoke action percentRank Exc
- Post Invoke action percentRank Inc
- Post Invoke action percentile Exc
- Post Invoke action percentile Inc
- Post Invoke action permut
- Post Invoke action permutationa
- Post Invoke action phi
- Post Invoke action pi
- Post Invoke action pmt
- Post Invoke action poisson Dist
- Post Invoke action power
- Post Invoke action ppmt
- Post Invoke action price
- Post Invoke action priceDisc
- Post Invoke action priceMat
- Post Invoke action product
- Post Invoke action proper
- Post Invoke action pv
- Post Invoke action quartile Exc
- Post Invoke action quartile Inc
- Post Invoke action quotient
- Post Invoke action radians
- Post Invoke action rand
- Post Invoke action randBetween
- Post Invoke action rank Avg
- Post Invoke action rank Eq
- Post Invoke action rate
- Post Invoke action received
- Post Invoke action replace
- Post Invoke action replaceB
- Post Invoke action rept
- Post Invoke action right
- Post Invoke action rightb
- Post Invoke action roman
- Post Invoke action round
- Post Invoke action roundDown
- Post Invoke action roundUp
- Post Invoke action rows
- Post Invoke action rri
- Post Invoke action sec
- Post Invoke action sech
- Post Invoke action second
- Post Invoke action seriesSum
- Post Invoke action sheet
- Post Invoke action sheets
- Post Invoke action sign
- Post Invoke action sin
- Post Invoke action sinh
- Post Invoke action skew
- Post Invoke action skew p
- Post Invoke action sln
- Post Invoke action small
- Post Invoke action sqrt
- Post Invoke action sqrtPi
- Post Invoke action stDevA
- Post Invoke action stDevPA
- Post Invoke action stDev P
- Post Invoke action stDev S
- Post Invoke action standardize
- Post Invoke action substitute
- Post Invoke action subtotal
- Post Invoke action sum
- Post Invoke action sumIf
- Post Invoke action sumIfs
- Post Invoke action sumSq
- Post Invoke action syd
- Post Invoke action t
- Post Invoke action t Dist
- Post Invoke action t Dist 2T
- Post Invoke action t Dist RT
- Post Invoke action t Inv
- Post Invoke action t Inv 2T
- Post Invoke action tan
- Post Invoke action tanh
- Post Invoke action tbillEq
- Post Invoke action tbillPrice
- Post Invoke action tbillYield
- Post Invoke action text
- Post Invoke action time
- Post Invoke action timevalue
- Post Invoke action today
- Post Invoke action trim
- Post Invoke action trimMean
- Post Invoke action true
- Post Invoke action trunc
- Post Invoke action type
- Post Invoke action unichar
- Post Invoke action unicode
- Post Invoke action upper
- Post Invoke action usdollar
- Post Invoke action value
- Post Invoke action varA
- Post Invoke action varPA
- Post Invoke action var P
- Post Invoke action var S
- Post Invoke action vdb
- Post Invoke action vlookup
- Post Invoke action weekNum
- Post Invoke action weekday
- Post Invoke action weibull Dist
- Post Invoke action workDay
- Post Invoke action workDay Intl
- Post Invoke action xirr
- Post Invoke action xnpv
- Post Invoke action xor
- Post Invoke action year
- Post Invoke action yearFrac
- Post Invoke action yield
- Post Invoke action yieldDisc
- Post Invoke action yieldMat
- Post Invoke action z Test
- Post Invoke action closeSession
- Post Invoke action createSession
- Post Invoke action refreshSession
- Post Invoke action add
- Post Invoke action addFormulaLocal
- Post Invoke action add
- Post Invoke action add
- Post Invoke action apply
- Post Invoke action applyBottomItemsFilter
- Post Invoke action applyBottomPercentFilter
- Post Invoke action applyCellColorFilter
- Post Invoke action applyCustomFilter
- Post Invoke action applyDynamicFilter
- Post Invoke action applyFontColorFilter
- Post Invoke action applyIconFilter
- Post Invoke action applyTopItemsFilter
- Post Invoke action applyTopPercentFilter
- Post Invoke action applyValuesFilter
- Post Invoke action clear
- Post Invoke action clearFilters
- Post Invoke action convertToRange
- Post Invoke action reapplyFilters
- Post Invoke action add
- Post Invoke action apply
- Post Invoke action clear
- Post Invoke action reapply
- Post Invoke action add
- Post Invoke action add
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action setSolidColor
- Post Invoke action clear
- Post Invoke action setSolidColor
- Post Invoke action clear
- Post Invoke action setSolidColor
- Post Invoke action setData
- Post Invoke action setPosition
- Post Invoke action clear
- Post Invoke action setSolidColor
- Post Invoke action clear
- Post Invoke action clear
- Post Invoke action setSolidColor
- Post Invoke action clear
- Post Invoke action setSolidColor
- Post Invoke action add
- Post Invoke action addFormulaLocal
- Post Invoke action refreshAll
- Post Invoke action refresh
- Post Invoke action protect
- Post Invoke action unprotect
- Post Invoke action add
- Post Invoke action add
- Post Invoke action apply
- Post Invoke action applyBottomItemsFilter
- Post Invoke action applyBottomPercentFilter
- Post Invoke action applyCellColorFilter
- Post Invoke action applyCustomFilter
- Post Invoke action applyDynamicFilter
- Post Invoke action applyFontColorFilter
- Post Invoke action applyIconFilter
- Post Invoke action applyTopItemsFilter
- Post Invoke action applyTopPercentFilter
- Post Invoke action applyValuesFilter
- Post Invoke action clear
- Post Invoke action clearFilters
- Post Invoke action convertToRange
- Post Invoke action reapplyFilters
- Post Invoke action add
- Post Invoke action apply
- Post Invoke action clear
- Post Invoke action reapply
- Post Invoke action addCopy
- Post Invoke action addCopyFromContentTypeHub
- Post Invoke action associateWithHubSites
- Post Invoke action copyToDefaultContentLocation
- Post Invoke action publish
- Post Invoke action unpublish
- Post Invoke action restore
- Post Invoke action restoreVersion
- Post Invoke action reauthorize

</details>

<details>
<summary><b>Drives Functions</b> (62 operations)</summary>

- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval
- Get Invoke function search
- Get Invoke function sessionInfoResource
- Get Invoke function tableRowOperationResult
- Get Invoke function range
- Get Invoke function count
- Get Invoke function itemAt
- Get Invoke function count
- Get Invoke function itemAt
- Get Invoke function dataBodyRange
- Get Invoke function headerRowRange
- Get Invoke function range
- Get Invoke function totalRowRange
- Get Invoke function dataBodyRange
- Get Invoke function headerRowRange
- Get Invoke function range
- Get Invoke function totalRowRange
- Get Invoke function count
- Get Invoke function itemAt
- Get Invoke function range
- Get Invoke function count
- Get Invoke function item
- Get Invoke function itemAt
- Get Invoke function image
- Get Invoke function image
- Get Invoke function image
- Get Invoke function image
- Get Invoke function count
- Get Invoke function itemAt
- Get Invoke function count
- Get Invoke function itemAt
- Get Invoke function cell
- Get Invoke function range
- Get Invoke function range
- Get Invoke function usedRange
- Get Invoke function usedRange
- Get Invoke function range
- Get Invoke function count
- Get Invoke function itemAt
- Get Invoke function count
- Get Invoke function itemAt
- Get Invoke function dataBodyRange
- Get Invoke function headerRowRange
- Get Invoke function range
- Get Invoke function totalRowRange
- Get Invoke function dataBodyRange
- Get Invoke function headerRowRange
- Get Invoke function range
- Get Invoke function totalRowRange
- Get Invoke function count
- Get Invoke function itemAt
- Get Invoke function range
- Get Invoke function getCompatibleHubContentTypes
- Get Invoke function isPublished
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval
- Get Invoke function recent
- Get Invoke function search
- Get Invoke function sharedWithMe

</details>

<details>
<summary><b>Drives List</b> (66 operations)</summary>

- Delete navigation property list for drives
- Get list from drives
- Patch Update the navigation property list in drives
- Get List columnDefinitions in a list
- Post Create a columnDefinition in a list
- Delete navigation property columns for drives
- Get columns from drives
- Patch Update the navigation property columns in drives
- Get sourceColumn from drives
- Get List contentTypes in a list
- Post Create new navigation property to contentTypes for drives
- Delete navigation property contentTypes for drives
- Get contentTypes from drives
- Patch Update the navigation property contentTypes in drives
- Get base from drives
- Get baseTypes from drives
- Get baseTypes from drives
- Get columnLinks from drives
- Post Create new navigation property to columnLinks for drives
- Delete navigation property columnLinks for drives
- Get columnLinks from drives
- Patch Update the navigation property columnLinks in drives
- Get columnPositions from drives
- Get columnPositions from drives
- Get List columnDefinitions in a content type
- Post Create a columnDefinition in a content type
- Delete navigation property columns for drives
- Get columns from drives
- Patch Update the navigation property columns in drives
- Get sourceColumn from drives
- Get drive from drives
- Get Enumerate items in a list
- Post Create a new item in a list
- Delete navigation property items for drives
- Get items from drives
- Patch Update the navigation property items in drives
- Get analytics from drives
- Get List documentSetVersions
- Post Create documentSetVersion
- Delete navigation property documentSetVersions for drives
- Get documentSetVersions from drives
- Patch Update the navigation property documentSetVersions in drives
- Get driveItem from drives
- Get content for the navigation property driveItem from drives
- Put Update content for the navigation property driveItem in drives
- Delete navigation property fields for drives
- Get fields from drives
- Patch Update listItem
- Get Listing versions of a ListItem
- Post Create new navigation property to versions for drives
- Delete navigation property versions for drives
- Get versions from drives
- Patch Update the navigation property versions in drives
- Delete navigation property fields for drives
- Get fields from drives
- Patch Update the navigation property fields in drives
- Get operations from drives
- Post Create new navigation property to operations for drives
- Delete navigation property operations for drives
- Get operations from drives
- Patch Update the navigation property operations in drives
- Get subscriptions from drives
- Post Create new navigation property to subscriptions for drives
- Delete navigation property subscriptions for drives
- Get subscriptions from drives
- Patch Update the navigation property subscriptions in drives

</details>

<details>
<summary><b>Education Education Root</b> (2 operations)</summary>

- Get education
- Patch Update education

</details>

<details>
<summary><b>Education Education Class</b> (68 operations)</summary>

- Get List educationClasses
- Post Create educationClass
- Delete navigation property classes for education
- Get classes from education
- Patch Update the navigation property classes in education
- Get List assignmentCategories
- Post Create educationCategory
- Delete navigation property assignmentCategories for education
- Get assignmentCategories from education
- Patch Update the navigation property assignmentCategories in education
- Delete navigation property assignmentDefaults for education
- Get educationAssignmentDefaults
- Patch Update educationAssignmentDefaults
- Delete navigation property assignmentSettings for education
- Get assignmentSettings from education
- Patch Update educationAssignmentSettings
- Get List class assignments
- Post Create educationAssignment
- Delete navigation property assignments for education
- Get assignments from education
- Patch Update the navigation property assignments in education
- Get List categories
- Post Create new navigation property to categories for education
- Get List categories
- Post Create new navigation property ref to categories for education
- Delete ref of navigation property categories for education
- Get List assignment resources
- Post Create educationAssignmentResource
- Delete navigation property resources for education
- Get resources from education
- Patch Update the navigation property resources in education
- Delete navigation property rubric for education
- Get educationRubric attached to educationAssignment
- Patch Update the navigation property rubric in education
- Delete ref of navigation property rubric for education
- Get educationRubric attached to educationAssignment
- Put Update the ref of navigation property rubric in education
- Get List submissions
- Post Create new navigation property to submissions for education
- Delete navigation property submissions for education
- Get submissions from education
- Patch Update the navigation property submissions in education
- Get List outcomes
- Post Create educationFeedbackResourceOutcome
- Delete navigation property outcomes for education
- Get outcomes from education
- Patch Update the navigation property outcomes in education
- Get List submission resources
- Post Create educationSubmissionResource
- Delete navigation property resources for education
- Get resources from education
- Patch Update the navigation property resources in education
- Get List submittedResources
- Post Create new navigation property to submittedResources for education
- Delete navigation property submittedResources for education
- Get submittedResources from education
- Patch Update the navigation property submittedResources in education
- Get group from education
- Get List members of an educationClass
- Get List members of an educationClass
- Post Create new navigation property ref to members for education
- Delete ref of navigation property members for education
- Get List schools
- Get schools from education
- Get List teachers
- Get List teachers
- Post Create new navigation property ref to teachers for education
- Delete ref of navigation property teachers for education

</details>

<details>
<summary><b>Education Functions</b> (10 operations)</summary>

- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta

</details>

<details>
<summary><b>Education Actions</b> (24 operations)</summary>

- Post Invoke action publish
- Post Invoke action setUpFeedbackResourcesFolder
- Post Invoke action setUpResourcesFolder
- Post Invoke action reassign
- Post Invoke action return
- Post Invoke action setUpResourcesFolder
- Post Invoke action submit
- Post Invoke action unsubmit
- Post Invoke action publish
- Post Invoke action setUpFeedbackResourcesFolder
- Post Invoke action setUpResourcesFolder
- Post Invoke action reassign
- Post Invoke action return
- Post Invoke action setUpResourcesFolder
- Post Invoke action submit
- Post Invoke action unsubmit
- Post Invoke action publish
- Post Invoke action setUpFeedbackResourcesFolder
- Post Invoke action setUpResourcesFolder
- Post Invoke action reassign
- Post Invoke action return
- Post Invoke action setUpResourcesFolder
- Post Invoke action submit
- Post Invoke action unsubmit

</details>

<details>
<summary><b>Education Education User</b> (114 operations)</summary>

- Delete navigation property me for education
- Get me from education
- Patch Update the navigation property me in education
- Get List assignments of a user
- Post Create new navigation property to assignments for education
- Delete navigation property assignments for education
- Get assignments from education
- Patch Update the navigation property assignments in education
- Get List categories
- Post Create new navigation property to categories for education
- Get List categories
- Post Create new navigation property ref to categories for education
- Delete ref of navigation property categories for education
- Get List assignment resources
- Post Create educationAssignmentResource
- Delete navigation property resources for education
- Get resources from education
- Patch Update the navigation property resources in education
- Delete navigation property rubric for education
- Get educationRubric attached to educationAssignment
- Patch Update the navigation property rubric in education
- Delete ref of navigation property rubric for education
- Get educationRubric attached to educationAssignment
- Put Update the ref of navigation property rubric in education
- Get List submissions
- Post Create new navigation property to submissions for education
- Delete navigation property submissions for education
- Get submissions from education
- Patch Update the navigation property submissions in education
- Get List outcomes
- Post Create educationFeedbackResourceOutcome
- Delete navigation property outcomes for education
- Get outcomes from education
- Patch Update the navigation property outcomes in education
- Get List submission resources
- Post Create educationSubmissionResource
- Delete navigation property resources for education
- Get resources from education
- Patch Update the navigation property resources in education
- Get List submittedResources
- Post Create new navigation property to submittedResources for education
- Delete navigation property submittedResources for education
- Get submittedResources from education
- Patch Update the navigation property submittedResources in education
- Get List classes of an educationUser
- Get classes from education
- Get List rubrics
- Post Create educationRubric
- Delete navigation property rubrics for education
- Get rubrics from education
- Patch Update the navigation property rubrics in education
- Get List schools of an educationUser
- Get schools from education
- Get List taughtClasses
- Get taughtClasses from education
- Get educationUser
- Get List educationUsers
- Post Create educationUser
- Delete navigation property users for education
- Get users from education
- Patch Update the navigation property users in education
- Get List assignments of a user
- Post Create new navigation property to assignments for education
- Delete navigation property assignments for education
- Get assignments from education
- Patch Update the navigation property assignments in education
- Get List categories
- Post Create new navigation property to categories for education
- Get List categories
- Post Create new navigation property ref to categories for education
- Delete ref of navigation property categories for education
- Get List assignment resources
- Post Create educationAssignmentResource
- Delete navigation property resources for education
- Get resources from education
- Patch Update the navigation property resources in education
- Delete navigation property rubric for education
- Get educationRubric attached to educationAssignment
- Patch Update the navigation property rubric in education
- Delete ref of navigation property rubric for education
- Get educationRubric attached to educationAssignment
- Put Update the ref of navigation property rubric in education
- Get List submissions
- Post Create new navigation property to submissions for education
- Delete navigation property submissions for education
- Get submissions from education
- Patch Update the navigation property submissions in education
- Get List outcomes
- Post Create educationFeedbackResourceOutcome
- Delete navigation property outcomes for education
- Get outcomes from education
- Patch Update the navigation property outcomes in education
- Get List submission resources
- Post Create educationSubmissionResource
- Delete navigation property resources for education
- Get resources from education
- Patch Update the navigation property resources in education
- Get List submittedResources
- Post Create new navigation property to submittedResources for education
- Delete navigation property submittedResources for education
- Get submittedResources from education
- Patch Update the navigation property submittedResources in education
- Get List classes of an educationUser
- Get classes from education
- Get List rubrics
- Post Create educationRubric
- Delete navigation property rubrics for education
- Get rubrics from education
- Patch Update the navigation property rubrics in education
- Get List schools of an educationUser
- Get schools from education
- Get List taughtClasses
- Get taughtClasses from education
- Get educationUser

</details>

<details>
<summary><b>Education Education School</b> (15 operations)</summary>

- Get List educationSchools
- Post Create educationSchool
- Delete navigation property schools for education
- Get schools from education
- Patch Update the navigation property schools in education
- Get List administrativeUnit an educationSchool
- Patch Update the navigation property administrativeUnit in education
- Get List classes of an educationSchool
- Get List classes of an educationSchool
- Post Create new navigation property ref to classes for education
- Delete ref of navigation property classes for education
- Get List users of an educationSchool
- Get List users of an educationSchool
- Post Create new navigation property ref to users for education
- Delete ref of navigation property users for education

</details>

<details>
<summary><b>External External</b> (2 operations)</summary>

- Get external
- Patch Update external

</details>

<details>
<summary><b>External External Connection</b> (28 operations)</summary>

- Get List externalConnections
- Post Create externalConnection
- Delete navigation property connections for external
- Get connections from external
- Patch Update the navigation property connections in external
- Get groups from external
- Post Create externalGroup
- Delete navigation property groups for external
- Get groups from external
- Patch Update the navigation property groups in external
- Get members from external
- Post Create identity
- Delete navigation property members for external
- Get members from external
- Patch Update the navigation property members in external
- Get items from external
- Post Create new navigation property to items for external
- Delete navigation property items for external
- Get items from external
- Patch Update the navigation property items in external
- Get operations from external
- Post Create new navigation property to operations for external
- Delete navigation property operations for external
- Get operations from external
- Patch Update the navigation property operations in external
- Delete navigation property schema for external
- Get schema
- Patch Update the navigation property schema in external

</details>

<details>
<summary><b>Group Lifecycle Policies Group Lifecycle Policy</b> (5 operations)</summary>

- Get List groupLifecyclePolicies
- Post Create groupLifecyclePolicy
- Delete groupLifecyclePolicy
- Get groupLifecyclePolicy
- Patch Update groupLifecyclePolicy

</details>

<details>
<summary><b>Group Lifecycle Policies Actions</b> (2 operations)</summary>

- Post Invoke action addGroup
- Post Invoke action removeGroup

</details>

<details>
<summary><b>Groups Group</b> (5 operations)</summary>

- Get List groups
- Post Create group
- Delete group
- Get group
- Patch Update group

</details>

<details>
<summary><b>Groups Directory Object</b> (25 operations)</summary>

- Get List acceptedSenders
- Get List acceptedSenders
- Post Create new navigation property ref to acceptedSenders for groups
- Delete ref of navigation property acceptedSenders for groups
- Get createdOnBehalfOf from groups
- Get memberOf from groups
- Get memberOf from groups
- Get members from groups
- Get ref of members from groups
- Post Create new navigation property ref to members for groups
- Delete ref of navigation property members for groups
- Get membersWithLicenseErrors from groups
- Get membersWithLicenseErrors from groups
- Get owners from groups
- Get ref of owners from groups
- Post Create new navigation property ref to owners for groups
- Delete ref of navigation property owners for groups
- Get List rejectedSenders
- Get List rejectedSenders
- Post Create new navigation property ref to rejectedSenders for groups
- Delete ref of navigation property rejectedSenders for groups
- Get transitiveMemberOf from groups
- Get transitiveMemberOf from groups
- Get transitiveMembers from groups
- Get transitiveMembers from groups

</details>

<details>
<summary><b>Groups App Role Assignment</b> (5 operations)</summary>

- Get appRoleAssignments from groups
- Post Grant an appRoleAssignment to a group
- Delete navigation property appRoleAssignments for groups
- Get appRoleAssignments from groups
- Patch Update the navigation property appRoleAssignments in groups

</details>

<details>
<summary><b>Groups Calendar</b> (107 operations)</summary>

- Get calendar from groups
- Get calendarPermissions from groups
- Post Create calendarPermission
- Delete navigation property calendarPermissions for groups
- Get calendarPermissions from groups
- Patch Update the navigation property calendarPermissions in groups
- Get calendarView from groups
- Get calendarView from groups
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for groups
- Get attachments from groups
- Get calendar from groups
- Get extensions from groups
- Post Create open extension
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get List instances
- Get instances from groups
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for groups
- Get attachments from groups
- Get calendar from groups
- Get extensions from groups
- Post Create open extension
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get List events
- Post Create event
- Delete navigation property events for groups
- Get events from groups
- Patch Update the navigation property events in groups
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for groups
- Get attachments from groups
- Get calendar from groups
- Get extensions from groups
- Post Create open extension
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get List instances
- Get instances from groups
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for groups
- Get attachments from groups
- Get calendar from groups
- Get extensions from groups
- Post Create open extension
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups

</details>

<details>
<summary><b>Groups Actions</b> (188 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action getSchedule
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action reply
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action forward
- Post Invoke action reply
- Post Invoke action forward
- Post Invoke action reply
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action addGroup
- Post Invoke action removeGroup
- Post Invoke action addFavorite
- Post Invoke action assignLicense
- Post Invoke action checkGrantedPermissionsForApp
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action removeFavorite
- Post Invoke action renew
- Post Invoke action resetUnseenCount
- Post Invoke action restore
- Post Invoke action subscribeByMail
- Post Invoke action unsubscribeByMail
- Post Invoke action validateProperties
- Post Invoke action getNotebookFromWebUrl
- Post Invoke action copyNotebook
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore
- Post Invoke action add
- Post Invoke action remove
- Post Invoke action addCopy
- Post Invoke action addCopyFromContentTypeHub
- Post Invoke action associateWithHubSites
- Post Invoke action copyToDefaultContentLocation
- Post Invoke action publish
- Post Invoke action unpublish
- Post Invoke action addCopy
- Post Invoke action addCopyFromContentTypeHub
- Post Invoke action associateWithHubSites
- Post Invoke action copyToDefaultContentLocation
- Post Invoke action publish
- Post Invoke action unpublish
- Post Invoke action restore
- Post Invoke action restoreVersion
- Post Invoke action reauthorize
- Post Invoke action getNotebookFromWebUrl
- Post Invoke action copyNotebook
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action grant
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action completeMigration
- Post Invoke action provisionEmail
- Post Invoke action removeEmail
- Post Invoke action upgrade
- Post Invoke action add
- Post Invoke action archive
- Post Invoke action clone
- Post Invoke action completeMigration
- Post Invoke action sendActivityNotification
- Post Invoke action unarchive
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action completeMigration
- Post Invoke action provisionEmail
- Post Invoke action removeEmail
- Post Invoke action share
- Post Invoke action reply
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action forward
- Post Invoke action reply
- Post Invoke action forward
- Post Invoke action reply

</details>

<details>
<summary><b>Groups Functions</b> (39 operations)</summary>

- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function allowedCalendarSharingRoles
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function getRecentNotebooks
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function getCompatibleHubContentTypes
- Get Invoke function isPublished
- Get Invoke function getCompatibleHubContentTypes
- Get Invoke function isPublished
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval
- Get Invoke function getApplicableContentTypesForList
- Get Invoke function getByPath
- Get Invoke function getRecentNotebooks
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function getAllMessages
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function doesUserHaveAccess
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function doesUserHaveAccess

</details>

<details>
<summary><b>Groups Event</b> (91 operations)</summary>

- Get calendarView from groups
- Get calendarView from groups
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for groups
- Get attachments from groups
- Get calendar from groups
- Get extensions from groups
- Post Create open extension
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get List instances
- Get instances from groups
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for groups
- Get attachments from groups
- Get calendar from groups
- Get extensions from groups
- Post Create open extension
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get List events
- Post Create event
- Delete navigation property events for groups
- Get events from groups
- Patch Update the navigation property events in groups
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for groups
- Get attachments from groups
- Get calendar from groups
- Get extensions from groups
- Post Create open extension
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get List instances
- Get instances from groups
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for groups
- Get attachments from groups
- Get calendar from groups
- Get extensions from groups
- Post Create open extension
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups

</details>

<details>
<summary><b>Groups Conversation</b> (50 operations)</summary>

- Get List conversations
- Post Create open extension
- Delete navigation property conversations for groups
- Get conversations from groups
- Get List threads
- Post Create thread
- Delete navigation property threads for groups
- Get threads from groups
- Patch Update the navigation property threads in groups
- Get List posts
- Get posts from groups
- Get List attachments
- Post Create new navigation property to attachments for groups
- Delete navigation property attachments for groups
- Get attachments from groups
- Get extensions from groups
- Post Create new navigation property to extensions for groups
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get inReplyTo from groups
- Get List attachments
- Post Create new navigation property to attachments for groups
- Delete navigation property attachments for groups
- Get attachments from groups
- Get extensions from groups
- Post Create new navigation property to extensions for groups
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups

</details>

<details>
<summary><b>Groups Drive</b> (3 operations)</summary>

- Get Drive
- Get List available drives
- Get drives from groups

</details>

<details>
<summary><b>Groups Extension</b> (5 operations)</summary>

- Get extensions from groups
- Post Create new navigation property to extensions for groups
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups

</details>

<details>
<summary><b>Groups Group Lifecycle Policy</b> (5 operations)</summary>

- Get List groupLifecyclePolicies
- Post Create new navigation property to groupLifecyclePolicies for groups
- Delete navigation property groupLifecyclePolicies for groups
- Get groupLifecyclePolicies from groups
- Patch Update the navigation property groupLifecyclePolicies in groups

</details>

<details>
<summary><b>Groups Onenote</b> (111 operations)</summary>

- Delete navigation property onenote for groups
- Get onenote from groups
- Patch Update the navigation property onenote in groups
- Get List notebooks
- Post Create notebook
- Delete navigation property notebooks for groups
- Get notebooks from groups
- Patch Update the navigation property notebooks in groups
- Get List sectionGroups
- Post Create sectionGroup
- Delete navigation property sectionGroups for groups
- Get sectionGroups from groups
- Patch Update the navigation property sectionGroups in groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List sectionGroups
- Get sectionGroups from groups
- Get List sections
- Post Create section
- Delete navigation property sections for groups
- Get sections from groups
- Patch Update the navigation property sections in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List sections
- Post Create section
- Delete navigation property sections for groups
- Get sections from groups
- Patch Update the navigation property sections in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get operations from groups
- Post Create new navigation property to operations for groups
- Delete navigation property operations for groups
- Get operations from groups
- Patch Update the navigation property operations in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get resources from groups
- Post Create new navigation property to resources for groups
- Delete navigation property resources for groups
- Get resources from groups
- Patch Update the navigation property resources in groups
- Get content for the navigation property resources from groups
- Put Update content for the navigation property resources in groups
- Get List sectionGroups
- Post Create new navigation property to sectionGroups for groups
- Delete navigation property sectionGroups for groups
- Get sectionGroups from groups
- Patch Update the navigation property sectionGroups in groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List sectionGroups
- Get sectionGroups from groups
- Get List sections
- Post Create section
- Delete navigation property sections for groups
- Get sections from groups
- Patch Update the navigation property sections in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List sections
- Post Create new navigation property to sections for groups
- Delete navigation property sections for groups
- Get sections from groups
- Patch Update the navigation property sections in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups

</details>

<details>
<summary><b>Groups Resource Specific Permission Grant</b> (5 operations)</summary>

- Get List permissionGrants of a group
- Post Create new navigation property to permissionGrants for groups
- Delete navigation property permissionGrants for groups
- Get permissionGrants from groups
- Patch Update the navigation property permissionGrants in groups

</details>

<details>
<summary><b>Groups Profile Photo</b> (8 operations)</summary>

- Get photo from groups
- Patch Update the navigation property photo in groups
- Get media content for the navigation property photo from groups
- Put Update media content for the navigation property photo in groups
- Get List photos
- Get photos from groups
- Get media content for the navigation property photos from groups
- Put Update media content for the navigation property photos in groups

</details>

<details>
<summary><b>Groups Planner Group</b> (50 operations)</summary>

- Delete navigation property planner for groups
- Get planner from groups
- Patch Update the navigation property planner in groups
- Get List plans
- Post Create new navigation property to plans for groups
- Delete navigation property plans for groups
- Get plans from groups
- Patch Update the navigation property plans in groups
- Get List buckets
- Post Create new navigation property to buckets for groups
- Delete navigation property buckets for groups
- Get buckets from groups
- Patch Update the navigation property buckets in groups
- Get List tasks
- Post Create new navigation property to tasks for groups
- Delete navigation property tasks for groups
- Get tasks from groups
- Patch Update the navigation property tasks in groups
- Delete navigation property assignedToTaskBoardFormat for groups
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in groups
- Delete navigation property bucketTaskBoardFormat for groups
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in groups
- Delete navigation property details for groups
- Get plannerTaskDetails
- Patch Update the navigation property details in groups
- Delete navigation property progressTaskBoardFormat for groups
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in groups
- Delete navigation property details for groups
- Get plannerPlanDetails
- Patch Update the navigation property details in groups
- Get List tasks
- Post Create new navigation property to tasks for groups
- Delete navigation property tasks for groups
- Get tasks from groups
- Patch Update the navigation property tasks in groups
- Delete navigation property assignedToTaskBoardFormat for groups
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in groups
- Delete navigation property bucketTaskBoardFormat for groups
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in groups
- Delete navigation property details for groups
- Get plannerTaskDetails
- Patch Update the navigation property details in groups
- Delete navigation property progressTaskBoardFormat for groups
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in groups

</details>

<details>
<summary><b>Groups Group Setting</b> (5 operations)</summary>

- Get List settings
- Post Create settings
- Delete navigation property settings for groups
- Get settings from groups
- Patch Update the navigation property settings in groups

</details>

<details>
<summary><b>Groups Site</b> (673 operations)</summary>

- Get sites from groups
- Get sites from groups
- Patch Update the navigation property sites in groups
- Get analytics from groups
- Get List columns in a site
- Post Create a columnDefinition in a site
- Delete navigation property columns for groups
- Get columns from groups
- Patch Update the navigation property columns in groups
- Get sourceColumn from groups
- Get List contentTypes in a site
- Post Create a content type
- Delete navigation property contentTypes for groups
- Get contentTypes from groups
- Patch Update the navigation property contentTypes in groups
- Get base from groups
- Get baseTypes from groups
- Get baseTypes from groups
- Get columnLinks from groups
- Post Create new navigation property to columnLinks for groups
- Delete navigation property columnLinks for groups
- Get columnLinks from groups
- Patch Update the navigation property columnLinks in groups
- Get columnPositions from groups
- Get columnPositions from groups
- Get List columnDefinitions in a content type
- Post Create a columnDefinition in a content type
- Delete navigation property columns for groups
- Get columns from groups
- Patch Update the navigation property columns in groups
- Get sourceColumn from groups
- Get Drive
- Get List available drives
- Get drives from groups
- Get externalColumns from groups
- Get externalColumns from groups
- Get items from groups
- Get items from groups
- Get Enumerate lists in a site
- Post Create a new list
- Delete navigation property lists for groups
- Get lists from groups
- Patch Update the navigation property lists in groups
- Get List columnDefinitions in a list
- Post Create a columnDefinition in a list
- Delete navigation property columns for groups
- Get columns from groups
- Patch Update the navigation property columns in groups
- Get sourceColumn from groups
- Get List contentTypes in a list
- Post Create new navigation property to contentTypes for groups
- Delete navigation property contentTypes for groups
- Get contentTypes from groups
- Patch Update the navigation property contentTypes in groups
- Get base from groups
- Get baseTypes from groups
- Get baseTypes from groups
- Get columnLinks from groups
- Post Create new navigation property to columnLinks for groups
- Delete navigation property columnLinks for groups
- Get columnLinks from groups
- Patch Update the navigation property columnLinks in groups
- Get columnPositions from groups
- Get columnPositions from groups
- Get List columnDefinitions in a content type
- Post Create a columnDefinition in a content type
- Delete navigation property columns for groups
- Get columns from groups
- Patch Update the navigation property columns in groups
- Get sourceColumn from groups
- Get drive from groups
- Get Enumerate items in a list
- Post Create a new item in a list
- Delete navigation property items for groups
- Get items from groups
- Patch Update the navigation property items in groups
- Get analytics from groups
- Get List documentSetVersions
- Post Create documentSetVersion
- Delete navigation property documentSetVersions for groups
- Get documentSetVersions from groups
- Patch Update the navigation property documentSetVersions in groups
- Get driveItem from groups
- Get content for the navigation property driveItem from groups
- Put Update content for the navigation property driveItem in groups
- Delete navigation property fields for groups
- Get fields from groups
- Patch Update listItem
- Get Listing versions of a ListItem
- Post Create new navigation property to versions for groups
- Delete navigation property versions for groups
- Get versions from groups
- Patch Update the navigation property versions in groups
- Delete navigation property fields for groups
- Get fields from groups
- Patch Update the navigation property fields in groups
- Get operations from groups
- Post Create new navigation property to operations for groups
- Delete navigation property operations for groups
- Get operations from groups
- Patch Update the navigation property operations in groups
- Get subscriptions from groups
- Post Create new navigation property to subscriptions for groups
- Delete navigation property subscriptions for groups
- Get subscriptions from groups
- Patch Update the navigation property subscriptions in groups
- Delete navigation property onenote for groups
- Get onenote from groups
- Patch Update the navigation property onenote in groups
- Get List notebooks
- Post Create notebook
- Delete navigation property notebooks for groups
- Get notebooks from groups
- Patch Update the navigation property notebooks in groups
- Get List sectionGroups
- Post Create sectionGroup
- Delete navigation property sectionGroups for groups
- Get sectionGroups from groups
- Patch Update the navigation property sectionGroups in groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List sectionGroups
- Get sectionGroups from groups
- Get List sections
- Post Create section
- Delete navigation property sections for groups
- Get sections from groups
- Patch Update the navigation property sections in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List sections
- Post Create section
- Delete navigation property sections for groups
- Get sections from groups
- Patch Update the navigation property sections in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get operations from groups
- Post Create new navigation property to operations for groups
- Delete navigation property operations for groups
- Get operations from groups
- Patch Update the navigation property operations in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get resources from groups
- Post Create new navigation property to resources for groups
- Delete navigation property resources for groups
- Get resources from groups
- Patch Update the navigation property resources in groups
- Get content for the navigation property resources from groups
- Put Update content for the navigation property resources in groups
- Get List sectionGroups
- Post Create new navigation property to sectionGroups for groups
- Delete navigation property sectionGroups for groups
- Get sectionGroups from groups
- Patch Update the navigation property sectionGroups in groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List sectionGroups
- Get sectionGroups from groups
- Get List sections
- Post Create section
- Delete navigation property sections for groups
- Get sections from groups
- Patch Update the navigation property sections in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List sections
- Post Create new navigation property to sections for groups
- Delete navigation property sections for groups
- Get sections from groups
- Patch Update the navigation property sections in groups
- Get pages from groups
- Post Create new navigation property to pages for groups
- Delete navigation property pages for groups
- Get pages from groups
- Patch Update the navigation property pages in groups
- Get content for the navigation property pages from groups
- Put Update content for the navigation property pages in groups
- Get parentNotebook from groups
- Get parentSection from groups
- Get parentNotebook from groups
- Get parentSectionGroup from groups
- Get List operations on a site
- Post Create new navigation property to operations for groups
- Delete navigation property operations for groups
- Get operations from groups
- Patch Update the navigation property operations in groups
- Get List permissions
- Post Create permission
- Delete navigation property permissions for groups
- Get permissions from groups
- Patch Update the navigation property permissions in groups
- Get Enumerate subsites
- Get sites from groups
- Delete navigation property termStore for groups
- Get store
- Patch Update store
- Get List termStore groups
- Post Create termStore group
- Delete navigation property groups for groups
- Get groups from groups
- Patch Update the navigation property groups in groups
- Get List sets
- Post Create new navigation property to sets for groups
- Delete navigation property sets for groups
- Get sets from groups
- Patch Update the navigation property sets in groups
- Get List children
- Post Create term
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Delete navigation property parentGroup for groups
- Get parentGroup from groups
- Patch Update the navigation property parentGroup in groups
- Get List relations
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get terms from groups
- Post Create new navigation property to terms for groups
- Delete navigation property terms for groups
- Get terms from groups
- Patch Update the navigation property terms in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get sets from groups
- Post Create new navigation property to sets for groups
- Delete navigation property sets for groups
- Get sets from groups
- Patch Update the navigation property sets in groups
- Get List children
- Post Create term
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Delete navigation property parentGroup for groups
- Get parentGroup from groups
- Patch Update the navigation property parentGroup in groups
- Get List sets
- Post Create new navigation property to sets for groups
- Delete navigation property sets for groups
- Get sets from groups
- Patch Update the navigation property sets in groups
- Get List children
- Post Create term
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get List relations
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get terms from groups
- Post Create new navigation property to terms for groups
- Delete navigation property terms for groups
- Get terms from groups
- Patch Update the navigation property terms in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get List relations
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get terms from groups
- Post Create new navigation property to terms for groups
- Delete navigation property terms for groups
- Get terms from groups
- Patch Update the navigation property terms in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get termStores from groups
- Post Create new navigation property to termStores for groups
- Delete navigation property termStores for groups
- Get termStores from groups
- Patch Update the navigation property termStores in groups
- Get List termStore groups
- Post Create termStore group
- Delete navigation property groups for groups
- Get groups from groups
- Patch Update the navigation property groups in groups
- Get List sets
- Post Create new navigation property to sets for groups
- Delete navigation property sets for groups
- Get sets from groups
- Patch Update the navigation property sets in groups
- Get List children
- Post Create term
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Delete navigation property parentGroup for groups
- Get parentGroup from groups
- Patch Update the navigation property parentGroup in groups
- Get List relations
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get terms from groups
- Post Create new navigation property to terms for groups
- Delete navigation property terms for groups
- Get terms from groups
- Patch Update the navigation property terms in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get sets from groups
- Post Create new navigation property to sets for groups
- Delete navigation property sets for groups
- Get sets from groups
- Patch Update the navigation property sets in groups
- Get List children
- Post Create term
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Delete navigation property parentGroup for groups
- Get parentGroup from groups
- Patch Update the navigation property parentGroup in groups
- Get List sets
- Post Create new navigation property to sets for groups
- Delete navigation property sets for groups
- Get sets from groups
- Patch Update the navigation property sets in groups
- Get List children
- Post Create term
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get List relations
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get terms from groups
- Post Create new navigation property to terms for groups
- Delete navigation property terms for groups
- Get terms from groups
- Patch Update the navigation property terms in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get List relations
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get terms from groups
- Post Create new navigation property to terms for groups
- Delete navigation property terms for groups
- Get terms from groups
- Patch Update the navigation property terms in groups
- Get children from groups
- Post Create new navigation property to children for groups
- Delete navigation property children for groups
- Get children from groups
- Patch Update the navigation property children in groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups
- Get relations from groups
- Post Create new navigation property to relations for groups
- Delete navigation property relations for groups
- Get relations from groups
- Patch Update the navigation property relations in groups
- Get fromTerm from groups
- Get set from groups
- Get toTerm from groups
- Get set from groups

</details>

<details>
<summary><b>Groups Team</b> (179 operations)</summary>

- Delete navigation property team for groups
- Get team from groups
- Patch Create team from group
- Get List allChannels
- Get allChannels from groups
- Get List channels
- Post Create channel
- Delete navigation property channels for groups
- Get channels from groups
- Patch Update the navigation property channels in groups
- Get filesFolder
- Get content for the navigation property filesFolder from groups
- Put Update content for the navigation property filesFolder in groups
- Get List members of a channel
- Post Add conversationMember
- Delete navigation property members for groups
- Get members from groups
- Patch Update the navigation property members in groups
- Get List channel messages
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for groups
- Get messages from groups
- Patch Update the navigation property messages in groups
- Get List hostedContents
- Post Create new navigation property to hostedContents for groups
- Delete navigation property hostedContents for groups
- Get hostedContents from groups
- Patch Update the navigation property hostedContents in groups
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for groups
- Get replies from groups
- Patch Update the navigation property replies in groups
- Get List hostedContents
- Post Create new navigation property to hostedContents for groups
- Delete navigation property hostedContents for groups
- Get hostedContents from groups
- Patch Update the navigation property hostedContents in groups
- Get List sharedWithChannelTeamInfo
- Post Create new navigation property to sharedWithTeams for groups
- Delete navigation property sharedWithTeams for groups
- Get sharedWithTeams from groups
- Patch Update the navigation property sharedWithTeams in groups
- Get List allowedMembers
- Get allowedMembers from groups
- Get List tabs in channel
- Post Create new navigation property to tabs for groups
- Delete navigation property tabs for groups
- Get tabs from groups
- Patch Update the navigation property tabs in groups
- Get teamsApp from groups
- Get group from groups
- Get List incomingChannels
- Get incomingChannels from groups
- Get List apps in team
- Post Add app to team
- Delete navigation property installedApps for groups
- Get installedApps from groups
- Patch Update the navigation property installedApps in groups
- Get teamsApp from groups
- Get teamsAppDefinition from groups
- Get List members of team
- Post Add member to team
- Delete navigation property members for groups
- Get members from groups
- Patch Update the navigation property members in groups
- Get operations from groups
- Post Create new navigation property to operations for groups
- Delete navigation property operations for groups
- Get operations from groups
- Patch Update the navigation property operations in groups
- Delete navigation property photo for groups
- Get photo from groups
- Patch Update the navigation property photo in groups
- Get media content for the navigation property photo from groups
- Put Update media content for the navigation property photo in groups
- Delete navigation property primaryChannel for groups
- Get primaryChannel
- Patch Update the navigation property primaryChannel in groups
- Get filesFolder
- Get content for the navigation property filesFolder from groups
- Put Update content for the navigation property filesFolder in groups
- Get List members of a channel
- Post Add conversationMember
- Delete navigation property members for groups
- Get members from groups
- Patch Update the navigation property members in groups
- Get List channel messages
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for groups
- Get messages from groups
- Patch Update the navigation property messages in groups
- Get List hostedContents
- Post Create new navigation property to hostedContents for groups
- Delete navigation property hostedContents for groups
- Get hostedContents from groups
- Patch Update the navigation property hostedContents in groups
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for groups
- Get replies from groups
- Patch Update the navigation property replies in groups
- Get List hostedContents
- Post Create new navigation property to hostedContents for groups
- Delete navigation property hostedContents for groups
- Get hostedContents from groups
- Patch Update the navigation property hostedContents in groups
- Get List sharedWithChannelTeamInfo
- Post Create new navigation property to sharedWithTeams for groups
- Delete navigation property sharedWithTeams for groups
- Get sharedWithTeams from groups
- Patch Update the navigation property sharedWithTeams in groups
- Get List allowedMembers
- Get allowedMembers from groups
- Get List tabs in channel
- Post Create new navigation property to tabs for groups
- Delete navigation property tabs for groups
- Get tabs from groups
- Patch Update the navigation property tabs in groups
- Get teamsApp from groups
- Delete navigation property schedule for groups
- Get schedule
- Put Update the navigation property schedule in groups
- Get List offerShiftRequest
- Post Create new navigation property to offerShiftRequests for groups
- Delete navigation property offerShiftRequests for groups
- Get offerShiftRequests from groups
- Patch Update the navigation property offerShiftRequests in groups
- Get List openShiftChangeRequests
- Post Create openShiftChangeRequest
- Delete navigation property openShiftChangeRequests for groups
- Get openShiftChangeRequests from groups
- Patch Update the navigation property openShiftChangeRequests in groups
- Get List openShifts
- Post Create new navigation property to openShifts for groups
- Delete navigation property openShifts for groups
- Get openShifts from groups
- Patch Update the navigation property openShifts in groups
- Get List scheduleGroups
- Post Create schedulingGroup
- Delete navigation property schedulingGroups for groups
- Get schedulingGroups from groups
- Patch Update the navigation property schedulingGroups in groups
- Get List shifts
- Post Create shift
- Delete navigation property shifts for groups
- Get shifts from groups
- Patch Update the navigation property shifts in groups
- Get List swapShiftsChangeRequest
- Post Create swapShiftsChangeRequest
- Delete navigation property swapShiftsChangeRequests for groups
- Get swapShiftsChangeRequests from groups
- Patch Update the navigation property swapShiftsChangeRequests in groups
- Get List timeOffReasons
- Post Create timeOffReason
- Delete navigation property timeOffReasons for groups
- Get timeOffReasons from groups
- Patch Update the navigation property timeOffReasons in groups
- Get List timeOffRequest
- Post Create new navigation property to timeOffRequests for groups
- Delete navigation property timeOffRequests for groups
- Get timeOffRequests from groups
- Patch Update the navigation property timeOffRequests in groups
- Get List timesOff
- Post Create timeOff
- Delete navigation property timesOff for groups
- Get timesOff from groups
- Patch Update the navigation property timesOff in groups
- Get List teamworkTags
- Post Create teamworkTag
- Delete navigation property tags for groups
- Get tags from groups
- Patch Update the navigation property tags in groups
- Get List members in a teamworkTag
- Post Create teamworkTagMember
- Delete navigation property members for groups
- Get members from groups
- Patch Update the navigation property members in groups
- Get template from groups

</details>

<details>
<summary><b>Groups Conversation Thread</b> (46 operations)</summary>

- Get List threads
- Post Create conversation thread
- Delete navigation property threads for groups
- Get threads from groups
- Patch Update the navigation property threads in groups
- Get List posts
- Get posts from groups
- Get List attachments
- Post Create new navigation property to attachments for groups
- Delete navigation property attachments for groups
- Get attachments from groups
- Get extensions from groups
- Post Create new navigation property to extensions for groups
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get inReplyTo from groups
- Get List attachments
- Post Create new navigation property to attachments for groups
- Delete navigation property attachments for groups
- Get attachments from groups
- Get extensions from groups
- Post Create new navigation property to extensions for groups
- Delete navigation property extensions for groups
- Get extensions from groups
- Patch Update the navigation property extensions in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups
- Get multiValueExtendedProperties from groups
- Post Create new navigation property to multiValueExtendedProperties for groups
- Delete navigation property multiValueExtendedProperties for groups
- Get multiValueExtendedProperties from groups
- Patch Update the navigation property multiValueExtendedProperties in groups
- Get singleValueExtendedProperties from groups
- Post Create new navigation property to singleValueExtendedProperties for groups
- Delete navigation property singleValueExtendedProperties for groups
- Get singleValueExtendedProperties from groups
- Patch Update the navigation property singleValueExtendedProperties in groups

</details>

<details>
<summary><b>Group Settings Group Setting</b> (5 operations)</summary>

- Get List settings
- Post Create settings
- Delete a group setting
- Get groupSetting
- Patch Update groupSetting

</details>

<details>
<summary><b>Group Setting Templates Group Setting Template</b> (5 operations)</summary>

- Get List groupSettingTemplates
- Post Add new entity to groupSettingTemplates
- Delete entity from groupSettingTemplates
- Get a group setting template
- Patch Update entity in groupSettingTemplates

</details>

<details>
<summary><b>Group Setting Templates Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Identity Identity Container</b> (2 operations)</summary>

- Get identity
- Patch Update identity

</details>

<details>
<summary><b>Identity Identity API Connector</b> (5 operations)</summary>

- Get List identityApiConnectors
- Post Create identityApiConnector
- Delete navigation property apiConnectors for identity
- Get apiConnectors from identity
- Patch Update the navigation property apiConnectors in identity

</details>

<details>
<summary><b>Identity Actions</b> (2 operations)</summary>

- Post Invoke action uploadClientCertificate
- Post Invoke action setOrder

</details>

<details>
<summary><b>Identity B 2 X Identity User Flow</b> (34 operations)</summary>

- Get List b2xIdentityUserFlows
- Post Create b2xIdentityUserFlow
- Delete navigation property b2xUserFlows for identity
- Get b2xUserFlows from identity
- Patch Update the navigation property b2xUserFlows in identity
- Get List languages
- Post Create new navigation property to languages for identity
- Delete navigation property languages for identity
- Get languages from identity
- Patch Update the navigation property languages in identity
- Get defaultPages from identity
- Post Create new navigation property to defaultPages for identity
- Delete navigation property defaultPages for identity
- Get defaultPages from identity
- Patch Update the navigation property defaultPages in identity
- Get media content for the navigation property defaultPages from identity
- Put Update media content for the navigation property defaultPages in identity
- Get List overridesPages
- Post Create new navigation property to overridesPages for identity
- Delete navigation property overridesPages for identity
- Get overridesPages from identity
- Patch Update the navigation property overridesPages in identity
- Get media content for the navigation property overridesPages from identity
- Put Update media content for the navigation property overridesPages in identity
- Get List userAttributeAssignments
- Post Create userAttributeAssignments
- Delete navigation property userAttributeAssignments for identity
- Get userAttributeAssignments from identity
- Patch Update the navigation property userAttributeAssignments in identity
- Get userAttribute from identity
- Get userFlowIdentityProviders from identity
- Get ref of userFlowIdentityProviders from identity
- Post Create new navigation property ref to userFlowIdentityProviders for identity
- Delete ref of navigation property userFlowIdentityProviders for identity

</details>

<details>
<summary><b>Identity Functions</b> (2 operations)</summary>

- Get Invoke function getOrder
- Get Invoke function availableProviderTypes

</details>

<details>
<summary><b>Identity Conditional Access Root</b> (20 operations)</summary>

- Delete navigation property conditionalAccess for identity
- Get conditionalAccess from identity
- Patch Update the navigation property conditionalAccess in identity
- Get List authenticationContextClassReferences
- Post Create new navigation property to authenticationContextClassReferences for identity
- Delete navigation property authenticationContextClassReferences for identity
- Get authenticationContextClassReferences from identity
- Patch Update the navigation property authenticationContextClassReferences in identity
- Get List namedLocations
- Post Create namedLocation
- Delete navigation property namedLocations for identity
- Get namedLocations from identity
- Patch Update the navigation property namedLocations in identity
- Get List policies
- Post Create conditionalAccessPolicy
- Delete navigation property policies for identity
- Get policies from identity
- Patch Update the navigation property policies in identity
- Get List conditionalAccessTemplates
- Get templates from identity

</details>

<details>
<summary><b>Identity Identity Provider Base</b> (5 operations)</summary>

- Get List identityProviders
- Post Create identityProvider
- Delete navigation property identityProviders for identity
- Get identityProviders from identity
- Patch Update the navigation property identityProviders in identity

</details>

<details>
<summary><b>Identity Identity User Flow Attribute</b> (5 operations)</summary>

- Get List identityUserFlowAttributes
- Post Create identityUserFlowAttribute
- Delete navigation property userFlowAttributes for identity
- Get userFlowAttributes from identity
- Patch Update the navigation property userFlowAttributes in identity

</details>

<details>
<summary><b>Identity Governance Identity Governance</b> (2 operations)</summary>

- Get identityGovernance
- Patch Update identityGovernance

</details>

<details>
<summary><b>Identity Governance Access Review Set</b> (43 operations)</summary>

- Delete navigation property accessReviews for identityGovernance
- Get accessReviews from identityGovernance
- Patch Update the navigation property accessReviews in identityGovernance
- Get List definitions
- Post Create definitions
- Delete navigation property definitions for identityGovernance
- Get definitions from identityGovernance
- Patch Update the navigation property definitions in identityGovernance
- Get List instances
- Post Create new navigation property to instances for identityGovernance
- Delete navigation property instances for identityGovernance
- Get instances from identityGovernance
- Patch Update the navigation property instances in identityGovernance
- Get List contactedReviewers
- Post Create new navigation property to contactedReviewers for identityGovernance
- Delete navigation property contactedReviewers for identityGovernance
- Get contactedReviewers from identityGovernance
- Patch Update the navigation property contactedReviewers in identityGovernance
- Get List decisions
- Post Create new navigation property to decisions for identityGovernance
- Delete navigation property decisions for identityGovernance
- Get decisions from identityGovernance
- Patch Update the navigation property decisions in identityGovernance
- Get List stages of an access review
- Post Create new navigation property to stages for identityGovernance
- Delete navigation property stages for identityGovernance
- Get stages from identityGovernance
- Patch Update the navigation property stages in identityGovernance
- Get List decisions from a multi stage access review
- Post Create new navigation property to decisions for identityGovernance
- Delete navigation property decisions for identityGovernance
- Get decisions from identityGovernance
- Patch Update the navigation property decisions in identityGovernance
- Get List historyDefinitions
- Post Create historyDefinitions
- Delete navigation property historyDefinitions for identityGovernance
- Get historyDefinitions from identityGovernance
- Patch Update the navigation property historyDefinitions in identityGovernance
- Get List instances of an accessReviewHistoryDefinition
- Post Create new navigation property to instances for identityGovernance
- Delete navigation property instances for identityGovernance
- Get instances from identityGovernance
- Patch Update the navigation property instances in identityGovernance

</details>

<details>
<summary><b>Identity Governance Functions</b> (14 operations)</summary>

- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function additionalAccess
- Get Invoke function additionalAccess
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser

</details>

<details>
<summary><b>Identity Governance Actions</b> (20 operations)</summary>

- Post Invoke action acceptRecommendations
- Post Invoke action applyDecisions
- Post Invoke action batchRecordDecisions
- Post Invoke action resetDecisions
- Post Invoke action sendReminder
- Post Invoke action stop
- Post Invoke action stop
- Post Invoke action stop
- Post Invoke action generateDownloadUri
- Post Invoke action getApplicablePolicyRequirements
- Post Invoke action cancel
- Post Invoke action reprocess
- Post Invoke action reprocess
- Post Invoke action getApplicablePolicyRequirements
- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties

</details>

<details>
<summary><b>Identity Governance App Consent Approval Route</b> (21 operations)</summary>

- Delete navigation property appConsent for identityGovernance
- Get appConsent from identityGovernance
- Patch Update the navigation property appConsent in identityGovernance
- Get List appConsentRequests
- Post Create new navigation property to appConsentRequests for identityGovernance
- Delete navigation property appConsentRequests for identityGovernance
- Get appConsentRequests from identityGovernance
- Patch Update the navigation property appConsentRequests in identityGovernance
- Get List userConsentRequests
- Post Create new navigation property to userConsentRequests for identityGovernance
- Delete navigation property userConsentRequests for identityGovernance
- Get userConsentRequests from identityGovernance
- Patch Update the navigation property userConsentRequests in identityGovernance
- Delete navigation property approval for identityGovernance
- Get approval from identityGovernance
- Patch Update the navigation property approval in identityGovernance
- Get List approval stages
- Post Create new navigation property to stages for identityGovernance
- Delete navigation property stages for identityGovernance
- Get stages from identityGovernance
- Patch Update the navigation property stages in identityGovernance

</details>

<details>
<summary><b>Identity Governance Entitlement Management</b> (120 operations)</summary>

- Delete navigation property entitlementManagement for identityGovernance
- Get entitlementManagement from identityGovernance
- Patch Update the navigation property entitlementManagement in identityGovernance
- Get accessPackageAssignmentApprovals from identityGovernance
- Post Create new navigation property to accessPackageAssignmentApprovals for identityGovernance
- Delete navigation property accessPackageAssignmentApprovals for identityGovernance
- Get accessPackageAssignmentApprovals from identityGovernance
- Patch Update the navigation property accessPackageAssignmentApprovals in identityGovernance
- Get List approval stages
- Post Create new navigation property to stages for identityGovernance
- Delete navigation property stages for identityGovernance
- Get stages from identityGovernance
- Patch Update the navigation property stages in identityGovernance
- Get List accessPackages
- Post Create accessPackage
- Delete navigation property accessPackages for identityGovernance
- Get accessPackages from identityGovernance
- Patch Update the navigation property accessPackages in identityGovernance
- Get List accessPackagesIncompatibleWith
- Get accessPackagesIncompatibleWith from identityGovernance
- Get assignmentPolicies from identityGovernance
- Post Create new navigation property to assignmentPolicies for identityGovernance
- Delete navigation property assignmentPolicies for identityGovernance
- Get assignmentPolicies from identityGovernance
- Patch Update the navigation property assignmentPolicies in identityGovernance
- Get accessPackage from identityGovernance
- Get catalog from identityGovernance
- Get questions from identityGovernance
- Post Create new navigation property to questions for identityGovernance
- Delete navigation property questions for identityGovernance
- Get questions from identityGovernance
- Patch Update the navigation property questions in identityGovernance
- Get catalog from identityGovernance
- Get List incompatibleAccessPackages
- Get List incompatibleAccessPackages
- Post Create new navigation property ref to incompatibleAccessPackages for identityGovernance
- Delete ref of navigation property incompatibleAccessPackages for identityGovernance
- Get List incompatibleGroups
- Get List incompatibleGroups
- Post Create new navigation property ref to incompatibleGroups for identityGovernance
- Delete ref of navigation property incompatibleGroups for identityGovernance
- Get List assignmentPolicies
- Post Create assignmentPolicies
- Delete navigation property assignmentPolicies for identityGovernance
- Get assignmentPolicies from identityGovernance
- Put Update the navigation property assignmentPolicies in identityGovernance
- Get accessPackage from identityGovernance
- Get catalog from identityGovernance
- Get questions from identityGovernance
- Post Create new navigation property to questions for identityGovernance
- Delete navigation property questions for identityGovernance
- Get questions from identityGovernance
- Patch Update the navigation property questions in identityGovernance
- Get List assignmentRequests
- Post Create accessPackageAssignmentRequest
- Delete navigation property assignmentRequests for identityGovernance
- Get assignmentRequests from identityGovernance
- Patch Update the navigation property assignmentRequests in identityGovernance
- Get accessPackage from identityGovernance
- Get assignment from identityGovernance
- Get requestor from identityGovernance
- Get List assignments
- Post Create new navigation property to assignments for identityGovernance
- Delete navigation property assignments for identityGovernance
- Get assignments from identityGovernance
- Patch Update the navigation property assignments in identityGovernance
- Get accessPackage from identityGovernance
- Get assignmentPolicy from identityGovernance
- Get target from identityGovernance
- Get List catalogs
- Post Create accessPackageCatalog
- Delete navigation property catalogs for identityGovernance
- Get catalogs from identityGovernance
- Patch Update the navigation property catalogs in identityGovernance
- Get accessPackages from identityGovernance
- Post Create new navigation property to accessPackages for identityGovernance
- Delete navigation property accessPackages for identityGovernance
- Get accessPackages from identityGovernance
- Patch Update the navigation property accessPackages in identityGovernance
- Get List accessPackagesIncompatibleWith
- Get accessPackagesIncompatibleWith from identityGovernance
- Get assignmentPolicies from identityGovernance
- Post Create new navigation property to assignmentPolicies for identityGovernance
- Delete navigation property assignmentPolicies for identityGovernance
- Get assignmentPolicies from identityGovernance
- Patch Update the navigation property assignmentPolicies in identityGovernance
- Get accessPackage from identityGovernance
- Get catalog from identityGovernance
- Get questions from identityGovernance
- Post Create new navigation property to questions for identityGovernance
- Delete navigation property questions for identityGovernance
- Get questions from identityGovernance
- Patch Update the navigation property questions in identityGovernance
- Get catalog from identityGovernance
- Get List incompatibleAccessPackages
- Get List incompatibleAccessPackages
- Post Create new navigation property ref to incompatibleAccessPackages for identityGovernance
- Delete ref of navigation property incompatibleAccessPackages for identityGovernance
- Get List incompatibleGroups
- Get List incompatibleGroups
- Post Create new navigation property ref to incompatibleGroups for identityGovernance
- Delete ref of navigation property incompatibleGroups for identityGovernance
- Get List connectedOrganizations
- Post Create new navigation property to connectedOrganizations for identityGovernance
- Delete navigation property connectedOrganizations for identityGovernance
- Get connectedOrganizations from identityGovernance
- Patch Update the navigation property connectedOrganizations in identityGovernance
- Get List externalSponsors
- Post Create new navigation property to externalSponsors for identityGovernance
- Get List externalSponsors
- Post Create new navigation property ref to externalSponsors for identityGovernance
- Delete ref of navigation property externalSponsors for identityGovernance
- Get List internalSponsors
- Post Create new navigation property to internalSponsors for identityGovernance
- Get List internalSponsors
- Post Create new navigation property ref to internalSponsors for identityGovernance
- Delete ref of navigation property internalSponsors for identityGovernance
- Delete navigation property settings for identityGovernance
- Get entitlementManagementSettings
- Patch Update entitlementManagementSettings

</details>

<details>
<summary><b>Identity Governance Terms Of Use Container</b> (41 operations)</summary>

- Delete navigation property termsOfUse for identityGovernance
- Get termsOfUse from identityGovernance
- Patch Update the navigation property termsOfUse in identityGovernance
- Get agreementAcceptances from identityGovernance
- Post Create new navigation property to agreementAcceptances for identityGovernance
- Delete navigation property agreementAcceptances for identityGovernance
- Get agreementAcceptances from identityGovernance
- Patch Update the navigation property agreementAcceptances in identityGovernance
- Get List agreements
- Post Create agreement
- Delete navigation property agreements for identityGovernance
- Get agreements from identityGovernance
- Patch Update the navigation property agreements in identityGovernance
- Get List acceptances
- Post Create new navigation property to acceptances for identityGovernance
- Delete navigation property acceptances for identityGovernance
- Get acceptances from identityGovernance
- Patch Update the navigation property acceptances in identityGovernance
- Delete navigation property file for identityGovernance
- Get agreementFile
- Patch Update the navigation property file in identityGovernance
- Get localizations from identityGovernance
- Post Create new navigation property to localizations for identityGovernance
- Delete navigation property localizations for identityGovernance
- Get localizations from identityGovernance
- Patch Update the navigation property localizations in identityGovernance
- Get versions from identityGovernance
- Post Create new navigation property to versions for identityGovernance
- Delete navigation property versions for identityGovernance
- Get versions from identityGovernance
- Patch Update the navigation property versions in identityGovernance
- Get files from identityGovernance
- Post Create agreementFileLocalization
- Delete navigation property files for identityGovernance
- Get files from identityGovernance
- Patch Update the navigation property files in identityGovernance
- Get versions from identityGovernance
- Post Create new navigation property to versions for identityGovernance
- Delete navigation property versions for identityGovernance
- Get versions from identityGovernance
- Patch Update the navigation property versions in identityGovernance

</details>

<details>
<summary><b>Identity Protection Identity Protection Root</b> (2 operations)</summary>

- Get identityProtection
- Patch Update identityProtection

</details>

<details>
<summary><b>Identity Protection Risk Detection</b> (5 operations)</summary>

- Get List riskDetections
- Post Create new navigation property to riskDetections for identityProtection
- Delete navigation property riskDetections for identityProtection
- Get riskDetections from identityProtection
- Patch Update the navigation property riskDetections in identityProtection

</details>

<details>
<summary><b>Identity Protection Risky Service Principal</b> (10 operations)</summary>

- Get List riskyServicePrincipals
- Post Create new navigation property to riskyServicePrincipals for identityProtection
- Delete navigation property riskyServicePrincipals for identityProtection
- Get riskyServicePrincipals from identityProtection
- Patch Update the navigation property riskyServicePrincipals in identityProtection
- Get List history risk history of riskyServicePrincipal
- Post Create new navigation property to history for identityProtection
- Delete navigation property history for identityProtection
- Get history from identityProtection
- Patch Update the navigation property history in identityProtection

</details>

<details>
<summary><b>Identity Protection Actions</b> (4 operations)</summary>

- Post Invoke action confirmCompromised
- Post Invoke action dismiss
- Post Invoke action confirmCompromised
- Post Invoke action dismiss

</details>

<details>
<summary><b>Identity Protection Risky User</b> (10 operations)</summary>

- Get List riskyUsers
- Post Create new navigation property to riskyUsers for identityProtection
- Delete navigation property riskyUsers for identityProtection
- Get riskyUsers from identityProtection
- Patch Update the navigation property riskyUsers in identityProtection
- Get history
- Post Create new navigation property to history for identityProtection
- Delete navigation property history for identityProtection
- Get history from identityProtection
- Patch Update the navigation property history in identityProtection

</details>

<details>
<summary><b>Identity Protection Service Principal Risk Detection</b> (5 operations)</summary>

- Get List servicePrincipalRiskDetections
- Post Create new navigation property to servicePrincipalRiskDetections for identityProtection
- Delete navigation property servicePrincipalRiskDetections for identityProtection
- Get servicePrincipalRiskDetections from identityProtection
- Patch Update the navigation property servicePrincipalRiskDetections in identityProtection

</details>

<details>
<summary><b>Information Protection Information Protection</b> (2 operations)</summary>

- Get informationProtection
- Patch Update informationProtection

</details>

<details>
<summary><b>Information Protection Bitlocker</b> (3 operations)</summary>

- Get bitlocker from informationProtection
- Get List recoveryKeys
- Get recoveryKeys from informationProtection

</details>

<details>
<summary><b>Information Protection Threat Assessment Request</b> (10 operations)</summary>

- Get List threatAssessmentRequests
- Post Create threatAssessmentRequest
- Delete navigation property threatAssessmentRequests for informationProtection
- Get threatAssessmentRequests from informationProtection
- Patch Update the navigation property threatAssessmentRequests in informationProtection
- Get results from informationProtection
- Post Create new navigation property to results for informationProtection
- Delete navigation property results for informationProtection
- Get results from informationProtection
- Patch Update the navigation property results in informationProtection

</details>

<details>
<summary><b>Invitations Invitation</b> (5 operations)</summary>

- Get entities from invitations
- Post Create invitation
- Delete entity from invitations
- Get entity from invitations by key
- Patch Update entity in invitations

</details>

<details>
<summary><b>Invitations User</b> (1 operations)</summary>

- Get invitedUser from invitations

</details>

<details>
<summary><b>Localizations Organizational Branding Localization</b> (11 operations)</summary>

- Get entities from localizations
- Post Add new entity to localizations
- Delete entity from localizations
- Get entity from localizations by key
- Patch Update entity in localizations
- Get backgroundImage for organizationalBrandingLocalization from localizations
- Put Update backgroundImage for organizationalBrandingLocalization in localizations
- Get bannerLogo for organizationalBrandingLocalization from localizations
- Put Update bannerLogo for organizationalBrandingLocalization in localizations
- Get squareLogo for organizationalBrandingLocalization from localizations
- Put Update squareLogo for organizationalBrandingLocalization in localizations

</details>

<details>
<summary><b>Me User</b> (2 operations)</summary>

- Get user
- Patch Update user

</details>

<details>
<summary><b>Me User Activity</b> (11 operations)</summary>

- Get activities from me
- Post Create new navigation property to activities for me
- Delete navigation property activities for me
- Get activities from me
- Patch Update the navigation property activities in me
- Get historyItems from me
- Post Create new navigation property to historyItems for me
- Delete navigation property historyItems for me
- Get historyItems from me
- Patch Update the navigation property historyItems in me
- Get activity from me

</details>

<details>
<summary><b>Me Functions</b> (58 operations)</summary>

- Get Invoke function recent
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function allowedCalendarSharingRoles
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function allowedCalendarSharingRoles
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function allowedCalendarSharingRoles
- Get Invoke function getAllMessages
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function getAllMessages
- Get Invoke function getAllMessages
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function doesUserHaveAccess
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function doesUserHaveAccess
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function exportDeviceAndAppManagementData
- Get Invoke function exportDeviceAndAppManagementData
- Get Invoke function getManagedAppDiagnosticStatuses
- Get Invoke function getManagedAppPolicies
- Get Invoke function getManagedDevicesWithAppFailures
- Get Invoke function reminderView
- Get Invoke function getRecentNotebooks
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function supportedLanguages
- Get Invoke function supportedTimeZones
- Get Invoke function supportedTimeZones
- Get Invoke function delta
- Get Invoke function delta

</details>

<details>
<summary><b>Me Agreement Acceptance</b> (2 operations)</summary>

- Get List agreementAcceptances
- Get agreementAcceptances from me

</details>

<details>
<summary><b>Me App Role Assignment</b> (5 operations)</summary>

- Get appRoleAssignments from me
- Post Grant an appRoleAssignment to a user
- Delete navigation property appRoleAssignments for me
- Get appRoleAssignments from me
- Patch Update the navigation property appRoleAssignments in me

</details>

<details>
<summary><b>Me Authentication</b> (43 operations)</summary>

- Delete navigation property authentication for me
- Get authentication from me
- Patch Update the navigation property authentication in me
- Get List emailMethods
- Post Create emailMethod
- Delete navigation property emailMethods for me
- Get emailMethods from me
- Patch Update the navigation property emailMethods in me
- Get fido2Methods from me
- Delete navigation property fido2Methods for me
- Get fido2Methods from me
- Get List methods
- Post Create new navigation property to methods for me
- Get methods from me
- Patch Update the navigation property methods in me
- Get List microsoftAuthenticatorAuthenticationMethods
- Delete navigation property microsoftAuthenticatorMethods for me
- Get microsoftAuthenticatorMethods from me
- Get device from me
- Get operations from me
- Post Create new navigation property to operations for me
- Delete navigation property operations for me
- Get operations from me
- Patch Update the navigation property operations in me
- Get List passwordMethods
- Post Create new navigation property to passwordMethods for me
- Get passwordMethods from me
- Get List phoneMethods
- Post Create phoneMethod
- Delete navigation property phoneMethods for me
- Get phoneMethods from me
- Patch Update the navigation property phoneMethods in me
- Get List softwareOathMethods
- Delete navigation property softwareOathMethods for me
- Get softwareOathMethods from me
- Get List temporaryAccessPassMethods
- Post Create temporaryAccessPassMethod
- Delete navigation property temporaryAccessPassMethods for me
- Get temporaryAccessPassMethods from me
- Get List windowsHelloForBusinessAuthenticationMethods
- Delete navigation property windowsHelloForBusinessMethods for me
- Get windowsHelloForBusinessMethods from me
- Get device from me

</details>

<details>
<summary><b>Me Actions</b> (264 operations)</summary>

- Post Invoke action resetPassword
- Post Invoke action disableSmsSignIn
- Post Invoke action enableSmsSignIn
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action getSchedule
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action getSchedule
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action getSchedule
- Post Invoke action upgrade
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action hideForUser
- Post Invoke action markChatReadForUser
- Post Invoke action markChatUnreadForUser
- Post Invoke action sendActivityNotification
- Post Invoke action unhideForUser
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action completeMigration
- Post Invoke action provisionEmail
- Post Invoke action removeEmail
- Post Invoke action upgrade
- Post Invoke action add
- Post Invoke action archive
- Post Invoke action clone
- Post Invoke action completeMigration
- Post Invoke action sendActivityNotification
- Post Invoke action unarchive
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action completeMigration
- Post Invoke action provisionEmail
- Post Invoke action removeEmail
- Post Invoke action share
- Post Invoke action createUploadSession
- Post Invoke action copy
- Post Invoke action createForward
- Post Invoke action createReply
- Post Invoke action createReplyAll
- Post Invoke action forward
- Post Invoke action move
- Post Invoke action reply
- Post Invoke action replyAll
- Post Invoke action send
- Post Invoke action copy
- Post Invoke action move
- Post Invoke action createUploadSession
- Post Invoke action copy
- Post Invoke action createForward
- Post Invoke action createReply
- Post Invoke action createReplyAll
- Post Invoke action forward
- Post Invoke action move
- Post Invoke action reply
- Post Invoke action replyAll
- Post Invoke action send
- Post Invoke action copy
- Post Invoke action move
- Post Invoke action bypassActivationLock
- Post Invoke action cleanWindowsDevice
- Post Invoke action deleteUserFromSharedAppleDevice
- Post Invoke action disableLostMode
- Post Invoke action locateDevice
- Post Invoke action logoutSharedAppleDeviceActiveUser
- Post Invoke action rebootNow
- Post Invoke action recoverPasscode
- Post Invoke action remoteLock
- Post Invoke action requestRemoteAssistance
- Post Invoke action resetPasscode
- Post Invoke action retire
- Post Invoke action shutDown
- Post Invoke action syncDevice
- Post Invoke action updateWindowsDeviceAccount
- Post Invoke action windowsDefenderScan
- Post Invoke action windowsDefenderUpdateSignatures
- Post Invoke action wipe
- Post Invoke action createUploadSession
- Post Invoke action copy
- Post Invoke action createForward
- Post Invoke action createReply
- Post Invoke action createReplyAll
- Post Invoke action forward
- Post Invoke action move
- Post Invoke action reply
- Post Invoke action replyAll
- Post Invoke action send
- Post Invoke action assignLicense
- Post Invoke action changePassword
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action exportPersonalData
- Post Invoke action findMeetingTimes
- Post Invoke action getMailTips
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action removeAllDevicesFromManagement
- Post Invoke action reprocessLicenseAssignment
- Post Invoke action restore
- Post Invoke action revokeSignInSessions
- Post Invoke action sendMail
- Post Invoke action translateExchangeIds
- Post Invoke action wipeManagedAppRegistrationsByDeviceTag
- Post Invoke action getNotebookFromWebUrl
- Post Invoke action copyNotebook
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action createOrGet
- Post Invoke action clearPresence
- Post Invoke action clearUserPreferredPresence
- Post Invoke action setPresence
- Post Invoke action setUserPreferredPresence
- Post Invoke action sendActivityNotification
- Post Invoke action createUploadSession

</details>

<details>
<summary><b>Me Calendar</b> (219 operations)</summary>

- Get calendar
- Patch Update calendar
- Get calendarPermissions from me
- Post Create calendarPermission
- Delete navigation property calendarPermissions for me
- Get calendarPermissions from me
- Patch Update the navigation property calendarPermissions in me
- Get calendarView from me
- Get calendarView from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List instances
- Get instances from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get List events
- Post Create event
- Delete navigation property events for me
- Get events from me
- Patch Update the navigation property events in me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List instances
- Get instances from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get List calendars
- Post Create calendar
- Delete navigation property calendars for me
- Get calendars from me
- Patch Update the navigation property calendars in me
- Get calendarPermissions from me
- Post Create calendarPermission
- Delete navigation property calendarPermissions for me
- Get calendarPermissions from me
- Patch Update the navigation property calendarPermissions in me
- Get calendarView from me
- Get calendarView from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List instances
- Get instances from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get List events
- Post Create event
- Delete navigation property events for me
- Get events from me
- Patch Update the navigation property events in me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List instances
- Get instances from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me

</details>

<details>
<summary><b>Me Calendar Group</b> (116 operations)</summary>

- Get List calendarGroups
- Post Create CalendarGroup
- Delete navigation property calendarGroups for me
- Get calendarGroups from me
- Patch Update the navigation property calendarGroups in me
- Get List calendars
- Post Create Calendar
- Delete navigation property calendars for me
- Get calendars from me
- Patch Update the navigation property calendars in me
- Get calendarPermissions from me
- Post Create calendarPermission
- Delete navigation property calendarPermissions for me
- Get calendarPermissions from me
- Patch Update the navigation property calendarPermissions in me
- Get List calendarView
- Get calendarView from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List instances
- Get instances from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get List events
- Post Create event
- Delete navigation property events for me
- Get events from me
- Patch Update the navigation property events in me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List instances
- Get instances from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me

</details>

<details>
<summary><b>Me Event</b> (91 operations)</summary>

- Get calendarView from me
- Get calendarView from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List instances
- Get instances from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get List events
- Post Create Event
- Delete navigation property events for me
- Get events from me
- Patch Update the navigation property events in me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List instances
- Get instances from me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get calendar from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me

</details>

<details>
<summary><b>Me Chat</b> (52 operations)</summary>

- Get List chats
- Post Create new navigation property to chats for me
- Delete navigation property chats for me
- Get chats from me
- Patch Update the navigation property chats in me
- Get List apps in chat
- Post Add app to chat
- Delete navigation property installedApps for me
- Get installedApps from me
- Patch Update the navigation property installedApps in me
- Get teamsApp from me
- Get teamsAppDefinition from me
- Delete navigation property lastMessagePreview for me
- Get lastMessagePreview from me
- Patch Update the navigation property lastMessagePreview in me
- Get List members of a chat
- Post Add member to a chat
- Delete navigation property members for me
- Get members from me
- Patch Update the navigation property members in me
- Get List messages in a chat
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for me
- Get messages from me
- Patch Update the navigation property messages in me
- Get List hostedContents
- Post Create new navigation property to hostedContents for me
- Delete navigation property hostedContents for me
- Get hostedContents from me
- Patch Update the navigation property hostedContents in me
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for me
- Get replies from me
- Patch Update the navigation property replies in me
- Get List hostedContents
- Post Create new navigation property to hostedContents for me
- Delete navigation property hostedContents for me
- Get hostedContents from me
- Patch Update the navigation property hostedContents in me
- Get List pinnedChatMessages in a chat
- Post Pin a message in a chat
- Delete navigation property pinnedMessages for me
- Get pinnedMessages from me
- Patch Update the navigation property pinnedMessages in me
- Get message from me
- Get List tabs in chat
- Post Add tab to chat
- Delete navigation property tabs for me
- Get tabs from me
- Patch Update the navigation property tabs in me
- Get teamsApp from me

</details>

<details>
<summary><b>Me Contact Folder</b> (78 operations)</summary>

- Get List contactFolders
- Post Create ContactFolder
- Delete navigation property contactFolders for me
- Get contactFolders from me
- Patch Update the navigation property contactFolders in me
- Get List childFolders
- Post Create ContactFolder
- Delete navigation property childFolders for me
- Get childFolders from me
- Patch Update the navigation property childFolders in me
- Get List contacts
- Post Create contact
- Delete navigation property contacts for me
- Get contacts from me
- Patch Update the navigation property contacts in me
- Get extensions from me
- Post Create new navigation property to extensions for me
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get photo from me
- Patch Update the navigation property photo in me
- Get media content for the navigation property photo from me
- Put Update media content for the navigation property photo in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get List contacts
- Post Create contact
- Delete navigation property contacts for me
- Get contacts from me
- Patch Update the navigation property contacts in me
- Get extensions from me
- Post Create new navigation property to extensions for me
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get photo from me
- Patch Update the navigation property photo in me
- Get media content for the navigation property photo from me
- Put Update media content for the navigation property photo in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me

</details>

<details>
<summary><b>Me Contact</b> (24 operations)</summary>

- Get List contacts
- Post Create contact
- Delete navigation property contacts for me
- Get contacts from me
- Patch Update the navigation property contacts in me
- Get extensions from me
- Post Create new navigation property to extensions for me
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get photo from me
- Patch Update the navigation property photo in me
- Get media content for the navigation property photo from me
- Put Update media content for the navigation property photo in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me

</details>

<details>
<summary><b>Me Directory Object</b> (18 operations)</summary>

- Get List createdObjects
- Get createdObjects from me
- Get directReports from me
- Get directReports from me
- Get List manager
- Delete ref of navigation property manager for me
- Get List manager
- Put Update the ref of navigation property manager in me
- Get memberOf from me
- Get memberOf from me
- Get ownedDevices from me
- Get ownedDevices from me
- Get ownedObjects from me
- Get ownedObjects from me
- Get registeredDevices from me
- Get registeredDevices from me
- Get transitiveMemberOf from me
- Get transitiveMemberOf from me

</details>

<details>
<summary><b>Me Device Management Troubleshooting Event</b> (5 operations)</summary>

- Get deviceManagementTroubleshootingEvents from me
- Post Create new navigation property to deviceManagementTroubleshootingEvents for me
- Delete navigation property deviceManagementTroubleshootingEvents for me
- Get deviceManagementTroubleshootingEvents from me
- Patch Update the navigation property deviceManagementTroubleshootingEvents in me

</details>

<details>
<summary><b>Me Drive</b> (3 operations)</summary>

- Get Drive
- Get List available drives
- Get drives from me

</details>

<details>
<summary><b>Me Extension</b> (5 operations)</summary>

- Get extensions from me
- Post Create new navigation property to extensions for me
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me

</details>

<details>
<summary><b>Me Site</b> (2 operations)</summary>

- Get List followed sites
- Get followedSites from me

</details>

<details>
<summary><b>Me Inference Classification</b> (7 operations)</summary>

- Get inferenceClassification from me
- Patch Update the navigation property inferenceClassification in me
- Get List overrides
- Post Create inferenceClassificationOverride
- Delete navigation property overrides for me
- Get overrides from me
- Patch Update the navigation property overrides in me

</details>

<details>
<summary><b>Me Office Graph Insights</b> (22 operations)</summary>

- Delete navigation property insights for me
- Get insights from me
- Patch Update the navigation property insights in me
- Get shared from me
- Post Create new navigation property to shared for me
- Delete navigation property shared for me
- Get shared from me
- Patch Update the navigation property shared in me
- Get lastSharedMethod from me
- Get resource from me
- Get trending from me
- Post Create new navigation property to trending for me
- Delete navigation property trending for me
- Get trending from me
- Patch Update the navigation property trending in me
- Get resource from me
- Get List used
- Post Create new navigation property to used for me
- Delete navigation property used for me
- Get used from me
- Patch Update the navigation property used in me
- Get resource from me

</details>

<details>
<summary><b>Me Team</b> (181 operations)</summary>

- Get List joinedTeams
- Post Create new navigation property to joinedTeams for me
- Delete navigation property joinedTeams for me
- Get joinedTeams from me
- Patch Update the navigation property joinedTeams in me
- Get List allChannels
- Get allChannels from me
- Get List channels
- Post Create channel
- Delete navigation property channels for me
- Get channels from me
- Patch Update the navigation property channels in me
- Get filesFolder
- Get content for the navigation property filesFolder from me
- Put Update content for the navigation property filesFolder in me
- Get List members of a channel
- Post Add conversationMember
- Delete navigation property members for me
- Get members from me
- Patch Update the navigation property members in me
- Get List channel messages
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for me
- Get messages from me
- Patch Update the navigation property messages in me
- Get List hostedContents
- Post Create new navigation property to hostedContents for me
- Delete navigation property hostedContents for me
- Get hostedContents from me
- Patch Update the navigation property hostedContents in me
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for me
- Get replies from me
- Patch Update the navigation property replies in me
- Get List hostedContents
- Post Create new navigation property to hostedContents for me
- Delete navigation property hostedContents for me
- Get hostedContents from me
- Patch Update the navigation property hostedContents in me
- Get List sharedWithChannelTeamInfo
- Post Create new navigation property to sharedWithTeams for me
- Delete navigation property sharedWithTeams for me
- Get sharedWithTeams from me
- Patch Update the navigation property sharedWithTeams in me
- Get List allowedMembers
- Get allowedMembers from me
- Get List tabs in channel
- Post Create new navigation property to tabs for me
- Delete navigation property tabs for me
- Get tabs from me
- Patch Update the navigation property tabs in me
- Get teamsApp from me
- Get group from me
- Get List incomingChannels
- Get incomingChannels from me
- Get List apps in team
- Post Add app to team
- Delete navigation property installedApps for me
- Get installedApps from me
- Patch Update the navigation property installedApps in me
- Get teamsApp from me
- Get teamsAppDefinition from me
- Get List members of team
- Post Add member to team
- Delete navigation property members for me
- Get members from me
- Patch Update the navigation property members in me
- Get operations from me
- Post Create new navigation property to operations for me
- Delete navigation property operations for me
- Get operations from me
- Patch Update the navigation property operations in me
- Delete navigation property photo for me
- Get photo from me
- Patch Update the navigation property photo in me
- Get media content for the navigation property photo from me
- Put Update media content for the navigation property photo in me
- Delete navigation property primaryChannel for me
- Get primaryChannel
- Patch Update the navigation property primaryChannel in me
- Get filesFolder
- Get content for the navigation property filesFolder from me
- Put Update content for the navigation property filesFolder in me
- Get List members of a channel
- Post Add conversationMember
- Delete navigation property members for me
- Get members from me
- Patch Update the navigation property members in me
- Get List channel messages
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for me
- Get messages from me
- Patch Update the navigation property messages in me
- Get List hostedContents
- Post Create new navigation property to hostedContents for me
- Delete navigation property hostedContents for me
- Get hostedContents from me
- Patch Update the navigation property hostedContents in me
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for me
- Get replies from me
- Patch Update the navigation property replies in me
- Get List hostedContents
- Post Create new navigation property to hostedContents for me
- Delete navigation property hostedContents for me
- Get hostedContents from me
- Patch Update the navigation property hostedContents in me
- Get List sharedWithChannelTeamInfo
- Post Create new navigation property to sharedWithTeams for me
- Delete navigation property sharedWithTeams for me
- Get sharedWithTeams from me
- Patch Update the navigation property sharedWithTeams in me
- Get List allowedMembers
- Get allowedMembers from me
- Get List tabs in channel
- Post Create new navigation property to tabs for me
- Delete navigation property tabs for me
- Get tabs from me
- Patch Update the navigation property tabs in me
- Get teamsApp from me
- Delete navigation property schedule for me
- Get schedule
- Put Update the navigation property schedule in me
- Get List offerShiftRequest
- Post Create new navigation property to offerShiftRequests for me
- Delete navigation property offerShiftRequests for me
- Get offerShiftRequests from me
- Patch Update the navigation property offerShiftRequests in me
- Get List openShiftChangeRequests
- Post Create openShiftChangeRequest
- Delete navigation property openShiftChangeRequests for me
- Get openShiftChangeRequests from me
- Patch Update the navigation property openShiftChangeRequests in me
- Get List openShifts
- Post Create new navigation property to openShifts for me
- Delete navigation property openShifts for me
- Get openShifts from me
- Patch Update the navigation property openShifts in me
- Get List scheduleGroups
- Post Create schedulingGroup
- Delete navigation property schedulingGroups for me
- Get schedulingGroups from me
- Patch Update the navigation property schedulingGroups in me
- Get List shifts
- Post Create shift
- Delete navigation property shifts for me
- Get shifts from me
- Patch Update the navigation property shifts in me
- Get List swapShiftsChangeRequest
- Post Create swapShiftsChangeRequest
- Delete navigation property swapShiftsChangeRequests for me
- Get swapShiftsChangeRequests from me
- Patch Update the navigation property swapShiftsChangeRequests in me
- Get List timeOffReasons
- Post Create timeOffReason
- Delete navigation property timeOffReasons for me
- Get timeOffReasons from me
- Patch Update the navigation property timeOffReasons in me
- Get List timeOffRequest
- Post Create new navigation property to timeOffRequests for me
- Delete navigation property timeOffRequests for me
- Get timeOffRequests from me
- Patch Update the navigation property timeOffRequests in me
- Get List timesOff
- Post Create timeOff
- Delete navigation property timesOff for me
- Get timesOff from me
- Patch Update the navigation property timesOff in me
- Get List teamworkTags
- Post Create teamworkTag
- Delete navigation property tags for me
- Get tags from me
- Patch Update the navigation property tags in me
- Get List members in a teamworkTag
- Post Create teamworkTagMember
- Delete navigation property members for me
- Get members from me
- Patch Update the navigation property members in me
- Get template from me

</details>

<details>
<summary><b>Me License Details</b> (5 operations)</summary>

- Get List licenseDetails
- Post Create new navigation property to licenseDetails for me
- Delete navigation property licenseDetails for me
- Get licenseDetails from me
- Patch Update the navigation property licenseDetails in me

</details>

<details>
<summary><b>Me Mail Folder</b> (92 operations)</summary>

- Get List mailFolders
- Post Create MailFolder
- Delete navigation property mailFolders for me
- Get mailFolders from me
- Patch Update the navigation property mailFolders in me
- Get List childFolders
- Post Create child folder
- Delete navigation property childFolders for me
- Get childFolders from me
- Patch Update the navigation property childFolders in me
- Get List rules
- Post Create rule
- Delete navigation property messageRules for me
- Get messageRules from me
- Patch Update the navigation property messageRules in me
- Get List messages
- Post Create message in a mailfolder
- Delete navigation property messages for me
- Get messages from me
- Patch Update the navigation property messages in me
- Get media content for the navigation property messages from me
- Put Update media content for the navigation property messages in me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get List rules
- Post Create rule
- Delete navigation property messageRules for me
- Get messageRules from me
- Patch Update the navigation property messageRules in me
- Get List messages
- Post Create message in a mailfolder
- Delete navigation property messages for me
- Get messages from me
- Patch Update the navigation property messages in me
- Get media content for the navigation property messages from me
- Put Update media content for the navigation property messages in me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me

</details>

<details>
<summary><b>Me Managed App Registration</b> (2 operations)</summary>

- Get managedAppRegistrations from me
- Get managedAppRegistrations from me

</details>

<details>
<summary><b>Me Managed Device</b> (19 operations)</summary>

- Get managedDevices from me
- Post Create new navigation property to managedDevices for me
- Delete navigation property managedDevices for me
- Get managedDevices from me
- Patch Update the navigation property managedDevices in me
- Delete navigation property deviceCategory for me
- Get deviceCategory from me
- Patch Update the navigation property deviceCategory in me
- Get deviceCompliancePolicyStates from me
- Post Create new navigation property to deviceCompliancePolicyStates for me
- Delete navigation property deviceCompliancePolicyStates for me
- Get deviceCompliancePolicyStates from me
- Patch Update the navigation property deviceCompliancePolicyStates in me
- Get deviceConfigurationStates from me
- Post Create new navigation property to deviceConfigurationStates for me
- Delete navigation property deviceConfigurationStates for me
- Get deviceConfigurationStates from me
- Patch Update the navigation property deviceConfigurationStates in me
- Get users from me

</details>

<details>
<summary><b>Me Message</b> (26 operations)</summary>

- Get open extension
- Post Create open extension
- Delete navigation property messages for me
- Get messages from me
- Patch Update the navigation property messages in me
- Get media content for the navigation property messages from me
- Put Update media content for the navigation property messages in me
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for me
- Get attachments from me
- Get extensions from me
- Post Create open extension
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get multiValueExtendedProperties from me
- Post Create new navigation property to multiValueExtendedProperties for me
- Delete navigation property multiValueExtendedProperties for me
- Get multiValueExtendedProperties from me
- Patch Update the navigation property multiValueExtendedProperties in me
- Get singleValueExtendedProperties from me
- Post Create new navigation property to singleValueExtendedProperties for me
- Delete navigation property singleValueExtendedProperties for me
- Get singleValueExtendedProperties from me
- Patch Update the navigation property singleValueExtendedProperties in me

</details>

<details>
<summary><b>Me O Auth 2 Permission Grant</b> (2 operations)</summary>

- Get List oauth2PermissionGrants
- Get oauth2PermissionGrants from me

</details>

<details>
<summary><b>Me Onenote</b> (111 operations)</summary>

- Delete navigation property onenote for me
- Get onenote from me
- Patch Update the navigation property onenote in me
- Get List notebooks
- Post Create notebook
- Delete navigation property notebooks for me
- Get notebooks from me
- Patch Update the navigation property notebooks in me
- Get List sectionGroups
- Post Create sectionGroup
- Delete navigation property sectionGroups for me
- Get sectionGroups from me
- Patch Update the navigation property sectionGroups in me
- Get parentNotebook from me
- Get parentSectionGroup from me
- Get List sectionGroups
- Get sectionGroups from me
- Get List sections
- Post Create section
- Delete navigation property sections for me
- Get sections from me
- Patch Update the navigation property sections in me
- Get pages from me
- Post Create new navigation property to pages for me
- Delete navigation property pages for me
- Get pages from me
- Patch Update the navigation property pages in me
- Get content for the navigation property pages from me
- Put Update content for the navigation property pages in me
- Get parentNotebook from me
- Get parentSection from me
- Get parentNotebook from me
- Get parentSectionGroup from me
- Get List sections
- Post Create section
- Delete navigation property sections for me
- Get sections from me
- Patch Update the navigation property sections in me
- Get pages from me
- Post Create new navigation property to pages for me
- Delete navigation property pages for me
- Get pages from me
- Patch Update the navigation property pages in me
- Get content for the navigation property pages from me
- Put Update content for the navigation property pages in me
- Get parentNotebook from me
- Get parentSection from me
- Get parentNotebook from me
- Get parentSectionGroup from me
- Get operations from me
- Post Create new navigation property to operations for me
- Delete navigation property operations for me
- Get operations from me
- Patch Update the navigation property operations in me
- Get pages from me
- Post Create new navigation property to pages for me
- Delete navigation property pages for me
- Get pages from me
- Patch Update the navigation property pages in me
- Get content for the navigation property pages from me
- Put Update content for the navigation property pages in me
- Get parentNotebook from me
- Get parentSection from me
- Get resources from me
- Post Create new navigation property to resources for me
- Delete navigation property resources for me
- Get resources from me
- Patch Update the navigation property resources in me
- Get content for the navigation property resources from me
- Put Update content for the navigation property resources in me
- Get List sectionGroups
- Post Create new navigation property to sectionGroups for me
- Delete navigation property sectionGroups for me
- Get sectionGroups from me
- Patch Update the navigation property sectionGroups in me
- Get parentNotebook from me
- Get parentSectionGroup from me
- Get List sectionGroups
- Get sectionGroups from me
- Get List sections
- Post Create section
- Delete navigation property sections for me
- Get sections from me
- Patch Update the navigation property sections in me
- Get pages from me
- Post Create new navigation property to pages for me
- Delete navigation property pages for me
- Get pages from me
- Patch Update the navigation property pages in me
- Get content for the navigation property pages from me
- Put Update content for the navigation property pages in me
- Get parentNotebook from me
- Get parentSection from me
- Get parentNotebook from me
- Get parentSectionGroup from me
- Get List sections
- Post Create new navigation property to sections for me
- Delete navigation property sections for me
- Get sections from me
- Patch Update the navigation property sections in me
- Get pages from me
- Post Create new navigation property to pages for me
- Delete navigation property pages for me
- Get pages from me
- Patch Update the navigation property pages in me
- Get content for the navigation property pages from me
- Put Update content for the navigation property pages in me
- Get parentNotebook from me
- Get parentSection from me
- Get parentNotebook from me
- Get parentSectionGroup from me

</details>

<details>
<summary><b>Me Online Meeting</b> (17 operations)</summary>

- Get onlineMeeting
- Post Create onlineMeeting
- Delete navigation property onlineMeetings for me
- Get onlineMeetings from me
- Patch Update the navigation property onlineMeetings in me
- Get List meetingAttendanceReports
- Post Create new navigation property to attendanceReports for me
- Delete navigation property attendanceReports for me
- Get attendanceReports from me
- Patch Update the navigation property attendanceReports in me
- Get List attendanceRecords
- Post Create new navigation property to attendanceRecords for me
- Delete navigation property attendanceRecords for me
- Get attendanceRecords from me
- Patch Update the navigation property attendanceRecords in me
- Get attendeeReport for the navigation property onlineMeetings from me
- Put Update attendeeReport for the navigation property onlineMeetings in me

</details>

<details>
<summary><b>Me Outlook User</b> (6 operations)</summary>

- Get outlook from me
- Get List Outlook categories
- Post Create Outlook category
- Delete navigation property masterCategories for me
- Get masterCategories from me
- Patch Update the navigation property masterCategories in me

</details>

<details>
<summary><b>Me Person</b> (2 operations)</summary>

- Get List people
- Get people from me

</details>

<details>
<summary><b>Me Profile Photo</b> (8 operations)</summary>

- Get photo from me
- Patch Update the navigation property photo in me
- Get media content for the navigation property photo from me
- Put Update media content for the navigation property photo in me
- Get photos from me
- Get photos from me
- Get media content for the navigation property photos from me
- Put Update media content for the navigation property photos in me

</details>

<details>
<summary><b>Me Planner User</b> (67 operations)</summary>

- Delete navigation property planner for me
- Get planner from me
- Patch Update the navigation property planner in me
- Get List plans
- Post Create new navigation property to plans for me
- Delete navigation property plans for me
- Get plans from me
- Patch Update the navigation property plans in me
- Get List buckets
- Post Create new navigation property to buckets for me
- Delete navigation property buckets for me
- Get buckets from me
- Patch Update the navigation property buckets in me
- Get List tasks
- Post Create new navigation property to tasks for me
- Delete navigation property tasks for me
- Get tasks from me
- Patch Update the navigation property tasks in me
- Delete navigation property assignedToTaskBoardFormat for me
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in me
- Delete navigation property bucketTaskBoardFormat for me
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in me
- Delete navigation property details for me
- Get plannerTaskDetails
- Patch Update the navigation property details in me
- Delete navigation property progressTaskBoardFormat for me
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in me
- Delete navigation property details for me
- Get plannerPlanDetails
- Patch Update the navigation property details in me
- Get List tasks
- Post Create new navigation property to tasks for me
- Delete navigation property tasks for me
- Get tasks from me
- Patch Update the navigation property tasks in me
- Delete navigation property assignedToTaskBoardFormat for me
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in me
- Delete navigation property bucketTaskBoardFormat for me
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in me
- Delete navigation property details for me
- Get plannerTaskDetails
- Patch Update the navigation property details in me
- Delete navigation property progressTaskBoardFormat for me
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in me
- Get List tasks
- Post Create new navigation property to tasks for me
- Delete navigation property tasks for me
- Get tasks from me
- Patch Update the navigation property tasks in me
- Delete navigation property assignedToTaskBoardFormat for me
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in me
- Delete navigation property bucketTaskBoardFormat for me
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in me
- Delete navigation property details for me
- Get plannerTaskDetails
- Patch Update the navigation property details in me
- Delete navigation property progressTaskBoardFormat for me
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in me

</details>

<details>
<summary><b>Me Presence</b> (3 operations)</summary>

- Delete navigation property presence for me
- Get presence
- Patch Update the navigation property presence in me

</details>

<details>
<summary><b>Me Scoped Role Membership</b> (5 operations)</summary>

- Get scopedRoleMemberOf from me
- Post Create new navigation property to scopedRoleMemberOf for me
- Delete navigation property scopedRoleMemberOf for me
- Get scopedRoleMemberOf from me
- Patch Update the navigation property scopedRoleMemberOf in me

</details>

<details>
<summary><b>Me User Settings</b> (6 operations)</summary>

- Delete navigation property settings for me
- Get settings from me
- Patch Update the navigation property settings in me
- Delete navigation property shiftPreferences for me
- Get shiftPreferences
- Patch Update shiftPreferences

</details>

<details>
<summary><b>Me User Teamwork</b> (14 operations)</summary>

- Delete navigation property teamwork for me
- Get teamwork from me
- Patch Update the navigation property teamwork in me
- Get List associatedTeamInfo
- Post Create new navigation property to associatedTeams for me
- Delete navigation property associatedTeams for me
- Get associatedTeams from me
- Patch Update the navigation property associatedTeams in me
- Get List apps installed for user
- Post Install app for user
- Delete navigation property installedApps for me
- Get installedApps from me
- Patch Update the navigation property installedApps in me
- Get chat between user and teamsApp

</details>

<details>
<summary><b>Me Todo</b> (45 operations)</summary>

- Delete navigation property todo for me
- Get todo from me
- Patch Update the navigation property todo in me
- Get List lists
- Post Create todoTaskList
- Delete navigation property lists for me
- Get lists from me
- Patch Update the navigation property lists in me
- Get extensions from me
- Post Create new navigation property to extensions for me
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List tasks
- Post Create todoTask
- Delete navigation property tasks for me
- Get tasks from me
- Patch Update the navigation property tasks in me
- Get attachmentSessions from me
- Delete navigation property attachmentSessions for me
- Get attachmentSessions from me
- Patch Update the navigation property attachmentSessions in me
- Get content for the navigation property attachmentSessions from me
- Put Update content for the navigation property attachmentSessions in me
- Get List taskFileAttachments
- Post Create taskFileAttachment
- Delete navigation property attachments for me
- Get attachments from me
- Get media content for the navigation property attachments from me
- Put Update media content for the navigation property attachments in me
- Get checklistItems from me
- Post Create new navigation property to checklistItems for me
- Delete navigation property checklistItems for me
- Get checklistItems from me
- Patch Update the navigation property checklistItems in me
- Get extensions from me
- Post Create new navigation property to extensions for me
- Delete navigation property extensions for me
- Get extensions from me
- Patch Update the navigation property extensions in me
- Get List linkedResources
- Post Create linkedResource
- Delete navigation property linkedResources for me
- Get linkedResources from me
- Patch Update the navigation property linkedResources in me

</details>

<details>
<summary><b>OAuth 2 Permission Grants O Auth 2 Permission Grant</b> (5 operations)</summary>

- Get List oauth2PermissionGrants delegated permission grants
- Post Create oAuth2PermissionGrant a delegated permission grant
- Delete oAuth2PermissionGrant a delegated permission grant
- Get oAuth2PermissionGrant a delegated permission grant
- Patch Update a delegated permission grant oAuth2PermissionGrant

</details>

<details>
<summary><b>OAuth 2 Permission Grants Functions</b> (1 operations)</summary>

- Get Invoke function delta

</details>

<details>
<summary><b>Organization Organization</b> (5 operations)</summary>

- Get List organization
- Post Add new entity to organization
- Delete entity from organization
- Get organization
- Patch Update organization

</details>

<details>
<summary><b>Organization Organizational Branding</b> (20 operations)</summary>

- Delete organizationalBranding
- Get organizationalBranding
- Patch Update organizationalBranding
- Get backgroundImage for the navigation property branding from organization
- Put Update backgroundImage for the navigation property branding in organization
- Get bannerLogo for the navigation property branding from organization
- Put Update bannerLogo for the navigation property branding in organization
- Get List localizations
- Post Create organizationalBrandingLocalization
- Delete navigation property localizations for organization
- Get localizations from organization
- Patch Update the navigation property localizations in organization
- Get backgroundImage for the navigation property localizations from organization
- Put Update backgroundImage for the navigation property localizations in organization
- Get bannerLogo for the navigation property localizations from organization
- Put Update bannerLogo for the navigation property localizations in organization
- Get squareLogo for the navigation property localizations from organization
- Put Update squareLogo for the navigation property localizations in organization
- Get squareLogo for the navigation property branding from organization
- Put Update squareLogo for the navigation property branding in organization

</details>

<details>
<summary><b>Organization Certificate Based Auth Configuration</b> (2 operations)</summary>

- Get List certificateBasedAuthConfigurations
- Get certificateBasedAuthConfiguration from organization

</details>

<details>
<summary><b>Organization Extension</b> (5 operations)</summary>

- Get extensions from organization
- Post Create new navigation property to extensions for organization
- Delete navigation property extensions for organization
- Get extensions from organization
- Patch Update the navigation property extensions in organization

</details>

<details>
<summary><b>Organization Actions</b> (9 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore
- Post Invoke action setMobileDeviceManagementAuthority

</details>

<details>
<summary><b>Permission Grants Resource Specific Permission Grant</b> (5 operations)</summary>

- Get entities from permissionGrants
- Post Add new entity to permissionGrants
- Delete entity from permissionGrants
- Get entity from permissionGrants by key
- Patch Update entity in permissionGrants

</details>

<details>
<summary><b>Permission Grants Actions</b> (8 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action restore

</details>

<details>
<summary><b>Places Place</b> (5 operations)</summary>

- Get place
- Post Add new entity to places
- Delete entity from places
- Get place
- Patch Update place

</details>

<details>
<summary><b>Place Room</b> (2 operations)</summary>

- Get the items of type microsoft graph room in the microsoft graph place collection
- Get the item of type microsoft graph place as microsoft graph room

</details>

<details>
<summary><b>Planner Planner</b> (2 operations)</summary>

- Get planner
- Patch Update planner

</details>

<details>
<summary><b>Planner Planner Bucket</b> (22 operations)</summary>

- Get List buckets
- Post Create plannerBucket
- Delete navigation property buckets for planner
- Get buckets from planner
- Patch Update the navigation property buckets in planner
- Get List tasks
- Post Create new navigation property to tasks for planner
- Delete navigation property tasks for planner
- Get tasks from planner
- Patch Update the navigation property tasks in planner
- Delete navigation property assignedToTaskBoardFormat for planner
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in planner
- Delete navigation property bucketTaskBoardFormat for planner
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in planner
- Delete navigation property details for planner
- Get plannerTaskDetails
- Patch Update the navigation property details in planner
- Delete navigation property progressTaskBoardFormat for planner
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in planner

</details>

<details>
<summary><b>Planner Planner Plan</b> (47 operations)</summary>

- Get List plans
- Post Create plannerPlan
- Delete navigation property plans for planner
- Get plans from planner
- Patch Update the navigation property plans in planner
- Get List buckets
- Post Create new navigation property to buckets for planner
- Delete navigation property buckets for planner
- Get buckets from planner
- Patch Update the navigation property buckets in planner
- Get List tasks
- Post Create new navigation property to tasks for planner
- Delete navigation property tasks for planner
- Get tasks from planner
- Patch Update the navigation property tasks in planner
- Delete navigation property assignedToTaskBoardFormat for planner
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in planner
- Delete navigation property bucketTaskBoardFormat for planner
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in planner
- Delete navigation property details for planner
- Get plannerTaskDetails
- Patch Update the navigation property details in planner
- Delete navigation property progressTaskBoardFormat for planner
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in planner
- Delete navigation property details for planner
- Get plannerPlanDetails
- Patch Update the navigation property details in planner
- Get List tasks
- Post Create new navigation property to tasks for planner
- Delete navigation property tasks for planner
- Get tasks from planner
- Patch Update the navigation property tasks in planner
- Delete navigation property assignedToTaskBoardFormat for planner
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in planner
- Delete navigation property bucketTaskBoardFormat for planner
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in planner
- Delete navigation property details for planner
- Get plannerTaskDetails
- Patch Update the navigation property details in planner
- Delete navigation property progressTaskBoardFormat for planner
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in planner

</details>

<details>
<summary><b>Planner Planner Task</b> (17 operations)</summary>

- Get List tasks
- Post Create plannerTask
- Delete navigation property tasks for planner
- Get tasks from planner
- Patch Update the navigation property tasks in planner
- Delete navigation property assignedToTaskBoardFormat for planner
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in planner
- Delete navigation property bucketTaskBoardFormat for planner
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in planner
- Delete navigation property details for planner
- Get plannerTaskDetails
- Patch Update the navigation property details in planner
- Delete navigation property progressTaskBoardFormat for planner
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in planner

</details>

<details>
<summary><b>Policies Policy Root</b> (2 operations)</summary>

- Get policies
- Patch Update policies

</details>

<details>
<summary><b>Policies Activity Based Timeout Policy</b> (5 operations)</summary>

- Get List activityBasedTimeoutPolicies
- Post Create activityBasedTimeoutPolicy
- Delete navigation property activityBasedTimeoutPolicies for policies
- Get activityBasedTimeoutPolicies from policies
- Patch Update the navigation property activityBasedTimeoutPolicies in policies

</details>

<details>
<summary><b>Policies Admin Consent Request Policy</b> (3 operations)</summary>

- Delete navigation property adminConsentRequestPolicy for policies
- Get adminConsentRequestPolicy
- Patch Update adminConsentRequestPolicy

</details>

<details>
<summary><b>Policies Authentication Flows Policy</b> (3 operations)</summary>

- Delete navigation property authenticationFlowsPolicy for policies
- Get authenticationFlowsPolicy
- Patch Update authenticationFlowsPolicy

</details>

<details>
<summary><b>Policies Authentication Methods Policy</b> (8 operations)</summary>

- Delete navigation property authenticationMethodsPolicy for policies
- Get authenticationMethodsPolicy
- Patch Update authenticationMethodsPolicy
- Get authenticationMethodConfigurations from policies
- Post Create new navigation property to authenticationMethodConfigurations for policies
- Delete navigation property authenticationMethodConfigurations for policies
- Get authenticationMethodConfigurations from policies
- Patch Update the navigation property authenticationMethodConfigurations in policies

</details>

<details>
<summary><b>Policies Authorization Policy</b> (3 operations)</summary>

- Delete navigation property authorizationPolicy for policies
- Get authorizationPolicy from policies
- Patch Update authorizationPolicy

</details>

<details>
<summary><b>Policies Claims Mapping Policy</b> (5 operations)</summary>

- Get List claimsMappingPolicies
- Post Create claimsMappingPolicy
- Delete navigation property claimsMappingPolicies for policies
- Get claimsMappingPolicies from policies
- Patch Update the navigation property claimsMappingPolicies in policies

</details>

<details>
<summary><b>Policies Conditional Access Policy</b> (5 operations)</summary>

- Get conditionalAccessPolicies from policies
- Post Create new navigation property to conditionalAccessPolicies for policies
- Delete navigation property conditionalAccessPolicies for policies
- Get conditionalAccessPolicies from policies
- Patch Update the navigation property conditionalAccessPolicies in policies

</details>

<details>
<summary><b>Policies Cross Tenant Access Policy</b> (11 operations)</summary>

- Delete navigation property crossTenantAccessPolicy for policies
- Get crossTenantAccessPolicy
- Patch Update crossTenantAccessPolicy
- Delete navigation property default for policies
- Get crossTenantAccessPolicyConfigurationDefault
- Patch Update crossTenantAccessPolicyConfigurationDefault
- Get List partners
- Post Create crossTenantAccessPolicyConfigurationPartner
- Delete navigation property partners for policies
- Get partners from policies
- Patch Update the navigation property partners in policies

</details>

<details>
<summary><b>Policies Actions</b> (4 operations)</summary>

- Post Invoke action resetToSystemDefault
- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties

</details>

<details>
<summary><b>Policies Feature Rollout Policy</b> (10 operations)</summary>

- Get List featureRolloutPolicies
- Post Create featureRolloutPolicy
- Delete navigation property featureRolloutPolicies for policies
- Get featureRolloutPolicies from policies
- Patch Update the navigation property featureRolloutPolicies in policies
- Get appliesTo from policies
- Post Create new navigation property to appliesTo for policies
- Get ref of appliesTo from policies
- Post Create new navigation property ref to appliesTo for policies
- Delete ref of navigation property appliesTo for policies

</details>

<details>
<summary><b>Policies Home Realm Discovery Policy</b> (5 operations)</summary>

- Get List homeRealmDiscoveryPolicies
- Post Create homeRealmDiscoveryPolicy
- Delete navigation property homeRealmDiscoveryPolicies for policies
- Get homeRealmDiscoveryPolicies from policies
- Patch Update the navigation property homeRealmDiscoveryPolicies in policies

</details>

<details>
<summary><b>Policies Identity Security Defaults Enforcement Policy</b> (3 operations)</summary>

- Delete navigation property identitySecurityDefaultsEnforcementPolicy for policies
- Get identitySecurityDefaultsEnforcementPolicy
- Patch Update identitySecurityDefaultsEnforcementPolicy

</details>

<details>
<summary><b>Policies Permission Grant Policy</b> (15 operations)</summary>

- Get List permissionGrantPolicies
- Post Create permissionGrantPolicy
- Delete navigation property permissionGrantPolicies for policies
- Get permissionGrantPolicies from policies
- Patch Update the navigation property permissionGrantPolicies in policies
- Get List excludes collection of permissionGrantPolicy
- Post Create permissionGrantConditionSet in excludes collection of permissionGrantPolicy
- Delete navigation property excludes for policies
- Get excludes from policies
- Patch Update the navigation property excludes in policies
- Get List includes collection of permissionGrantPolicy
- Post Create permissionGrantConditionSet in includes collection of permissionGrantPolicy
- Delete navigation property includes for policies
- Get includes from policies
- Patch Update the navigation property includes in policies

</details>

<details>
<summary><b>Policies Unified Role Management Policy</b> (15 operations)</summary>

- Get List roleManagementPolicies
- Post Create new navigation property to roleManagementPolicies for policies
- Delete navigation property roleManagementPolicies for policies
- Get roleManagementPolicies from policies
- Patch Update the navigation property roleManagementPolicies in policies
- Get effectiveRules from policies
- Post Create new navigation property to effectiveRules for policies
- Delete navigation property effectiveRules for policies
- Get effectiveRules from policies
- Patch Update the navigation property effectiveRules in policies
- Get List rules for a role management policy
- Post Create new navigation property to rules for policies
- Delete navigation property rules for policies
- Get rules from policies
- Patch Update the navigation property rules in policies

</details>

<details>
<summary><b>Policies Unified Role Management Policy Assignment</b> (6 operations)</summary>

- Get List roleManagementPolicyAssignments
- Post Create new navigation property to roleManagementPolicyAssignments for policies
- Delete navigation property roleManagementPolicyAssignments for policies
- Get roleManagementPolicyAssignments from policies
- Patch Update the navigation property roleManagementPolicyAssignments in policies
- Get policy from policies

</details>

<details>
<summary><b>Policies Token Issuance Policy</b> (5 operations)</summary>

- Get List tokenIssuancePolicy
- Post Create tokenIssuancePolicy
- Delete navigation property tokenIssuancePolicies for policies
- Get tokenIssuancePolicies from policies
- Patch Update the navigation property tokenIssuancePolicies in policies

</details>

<details>
<summary><b>Policies Token Lifetime Policy</b> (5 operations)</summary>

- Get List tokenLifetimePolicies
- Post Create tokenLifetimePolicy
- Delete navigation property tokenLifetimePolicies for policies
- Get tokenLifetimePolicies from policies
- Patch Update the navigation property tokenLifetimePolicies in policies

</details>

<details>
<summary><b>Print Print</b> (2 operations)</summary>

- Get print
- Patch Update print

</details>

<details>
<summary><b>Print Print Connector</b> (5 operations)</summary>

- Get List printConnectors
- Post Create new navigation property to connectors for print
- Delete navigation property connectors for print
- Get connectors from print
- Patch Update the navigation property connectors in print

</details>

<details>
<summary><b>Print Print Operation</b> (5 operations)</summary>

- Get operations from print
- Post Create new navigation property to operations for print
- Delete navigation property operations for print
- Get operations from print
- Patch Update the navigation property operations in print

</details>

<details>
<summary><b>Print Printer</b> (15 operations)</summary>

- Get List printers
- Post Create new navigation property to printers for print
- Delete navigation property printers for print
- Get printers from print
- Patch Update the navigation property printers in print
- Get List printConnectors for a printer
- Get connectors from print
- Get List printerShares for a printer
- Get shares from print
- Get List taskTriggers
- Post Create printTaskTrigger
- Delete navigation property taskTriggers for print
- Get taskTriggers from print
- Patch Update the navigation property taskTriggers in print
- Get definition from print

</details>

<details>
<summary><b>Print Actions</b> (2 operations)</summary>

- Post Invoke action create
- Post Invoke action restoreFactoryDefaults

</details>

<details>
<summary><b>Print Print Service</b> (10 operations)</summary>

- Get List printServices
- Post Create new navigation property to services for print
- Delete navigation property services for print
- Get services from print
- Patch Update the navigation property services in print
- Get List endpoints
- Post Create new navigation property to endpoints for print
- Delete navigation property endpoints for print
- Get endpoints from print
- Patch Update the navigation property endpoints in print

</details>

<details>
<summary><b>Print Printer Share</b> (14 operations)</summary>

- Get List shares
- Post Create printerShare
- Delete navigation property shares for print
- Get shares from print
- Patch Update the navigation property shares in print
- Get List allowedGroups
- Get List allowedGroups
- Post Create new navigation property ref to allowedGroups for print
- Delete ref of navigation property allowedGroups for print
- Get List allowedUsers
- Get List allowedUsers
- Post Create new navigation property ref to allowedUsers for print
- Delete ref of navigation property allowedUsers for print
- Get printer from print

</details>

<details>
<summary><b>Print Print Task Definition</b> (12 operations)</summary>

- Get List taskDefinitions
- Post Create printTaskDefinition
- Delete navigation property taskDefinitions for print
- Get taskDefinitions from print
- Patch Update the navigation property taskDefinitions in print
- Get List tasks
- Post Create new navigation property to tasks for print
- Delete navigation property tasks for print
- Get tasks from print
- Patch Update the navigation property tasks in print
- Get definition from print
- Get trigger from print

</details>

<details>
<summary><b>Privacy Privacy</b> (2 operations)</summary>

- Get privacy
- Patch Update privacy

</details>

<details>
<summary><b>Privacy Subject Rights Request</b> (11 operations)</summary>

- Get List subjectRightsRequests
- Post Create subjectRightsRequest
- Delete navigation property subjectRightsRequests for privacy
- Get subjectRightsRequests from privacy
- Patch Update the navigation property subjectRightsRequests in privacy
- Get List notes
- Post Create authoredNote
- Delete navigation property notes for privacy
- Get notes from privacy
- Patch Update the navigation property notes in privacy
- Get team from privacy

</details>

<details>
<summary><b>Privacy Functions</b> (2 operations)</summary>

- Get Invoke function getFinalAttachment
- Get Invoke function getFinalReport

</details>

<details>
<summary><b>Reports Report Root</b> (2 operations)</summary>

- Get reports
- Patch Update reports

</details>

<details>
<summary><b>Reports Print Usage By Printer</b> (10 operations)</summary>

- Get List dailyPrintUsageByPrinter
- Post Create new navigation property to dailyPrintUsageByPrinter for reports
- Delete navigation property dailyPrintUsageByPrinter for reports
- Get dailyPrintUsageByPrinter from reports
- Patch Update the navigation property dailyPrintUsageByPrinter in reports
- Get List monthlyPrintUsageByPrinter
- Post Create new navigation property to monthlyPrintUsageByPrinter for reports
- Delete navigation property monthlyPrintUsageByPrinter for reports
- Get monthlyPrintUsageByPrinter from reports
- Patch Update the navigation property monthlyPrintUsageByPrinter in reports

</details>

<details>
<summary><b>Reports Print Usage By User</b> (10 operations)</summary>

- Get List dailyPrintUsageByUser
- Post Create new navigation property to dailyPrintUsageByUser for reports
- Delete navigation property dailyPrintUsageByUser for reports
- Get dailyPrintUsageByUser from reports
- Patch Update the navigation property dailyPrintUsageByUser in reports
- Get List monthlyPrintUsageByUser
- Post Create new navigation property to monthlyPrintUsageByUser for reports
- Delete navigation property monthlyPrintUsageByUser for reports
- Get monthlyPrintUsageByUser from reports
- Patch Update the navigation property monthlyPrintUsageByUser in reports

</details>

<details>
<summary><b>Reports Functions</b> (99 operations)</summary>

- Get Invoke function deviceConfigurationDeviceActivity
- Get Invoke function deviceConfigurationUserActivity
- Get Invoke function getEmailActivityCounts
- Get Invoke function getEmailActivityUserCounts
- Get Invoke function getEmailActivityUserDetail
- Get Invoke function getEmailActivityUserDetail
- Get Invoke function getEmailAppUsageAppsUserCounts
- Get Invoke function getEmailAppUsageUserCounts
- Get Invoke function getEmailAppUsageUserDetail
- Get Invoke function getEmailAppUsageUserDetail
- Get Invoke function getEmailAppUsageVersionsUserCounts
- Get Invoke function getGroupArchivedPrintJobs
- Get Invoke function getM365AppPlatformUserCounts
- Get Invoke function getM365AppUserCounts
- Get Invoke function getM365AppUserDetail
- Get Invoke function getM365AppUserDetail
- Get Invoke function getMailboxUsageDetail
- Get Invoke function getMailboxUsageMailboxCounts
- Get Invoke function getMailboxUsageQuotaStatusMailboxCounts
- Get Invoke function getMailboxUsageStorage
- Get Invoke function getOffice365ActivationCounts
- Get Invoke function getOffice365ActivationsUserCounts
- Get Invoke function getOffice365ActivationsUserDetail
- Get Invoke function getOffice365ActiveUserCounts
- Get Invoke function getOffice365ActiveUserDetail
- Get Invoke function getOffice365ActiveUserDetail
- Get Invoke function getOffice365GroupsActivityCounts
- Get Invoke function getOffice365GroupsActivityDetail
- Get Invoke function getOffice365GroupsActivityDetail
- Get Invoke function getOffice365GroupsActivityFileCounts
- Get Invoke function getOffice365GroupsActivityGroupCounts
- Get Invoke function getOffice365GroupsActivityStorage
- Get Invoke function getOffice365ServicesUserCounts
- Get Invoke function getOneDriveActivityFileCounts
- Get Invoke function getOneDriveActivityUserCounts
- Get Invoke function getOneDriveActivityUserDetail
- Get Invoke function getOneDriveActivityUserDetail
- Get Invoke function getOneDriveUsageAccountCounts
- Get Invoke function getOneDriveUsageAccountDetail
- Get Invoke function getOneDriveUsageAccountDetail
- Get Invoke function getOneDriveUsageFileCounts
- Get Invoke function getOneDriveUsageStorage
- Get Invoke function getPrinterArchivedPrintJobs
- Get Invoke function getSharePointActivityFileCounts
- Get Invoke function getSharePointActivityPages
- Get Invoke function getSharePointActivityUserCounts
- Get Invoke function getSharePointActivityUserDetail
- Get Invoke function getSharePointActivityUserDetail
- Get Invoke function getSharePointSiteUsageDetail
- Get Invoke function getSharePointSiteUsageDetail
- Get Invoke function getSharePointSiteUsageFileCounts
- Get Invoke function getSharePointSiteUsagePages
- Get Invoke function getSharePointSiteUsageSiteCounts
- Get Invoke function getSharePointSiteUsageStorage
- Get Invoke function getSkypeForBusinessActivityCounts
- Get Invoke function getSkypeForBusinessActivityUserCounts
- Get Invoke function getSkypeForBusinessActivityUserDetail
- Get Invoke function getSkypeForBusinessActivityUserDetail
- Get Invoke function getSkypeForBusinessDeviceUsageDistributionUserCounts
- Get Invoke function getSkypeForBusinessDeviceUsageUserCounts
- Get Invoke function getSkypeForBusinessDeviceUsageUserDetail
- Get Invoke function getSkypeForBusinessDeviceUsageUserDetail
- Get Invoke function getSkypeForBusinessOrganizerActivityCounts
- Get Invoke function getSkypeForBusinessOrganizerActivityMinuteCounts
- Get Invoke function getSkypeForBusinessOrganizerActivityUserCounts
- Get Invoke function getSkypeForBusinessParticipantActivityCounts
- Get Invoke function getSkypeForBusinessParticipantActivityMinuteCounts
- Get Invoke function getSkypeForBusinessParticipantActivityUserCounts
- Get Invoke function getSkypeForBusinessPeerToPeerActivityCounts
- Get Invoke function getSkypeForBusinessPeerToPeerActivityMinuteCounts
- Get Invoke function getSkypeForBusinessPeerToPeerActivityUserCounts
- Get Invoke function getTeamsDeviceUsageDistributionUserCounts
- Get Invoke function getTeamsDeviceUsageUserCounts
- Get Invoke function getTeamsDeviceUsageUserDetail
- Get Invoke function getTeamsDeviceUsageUserDetail
- Get Invoke function getTeamsUserActivityCounts
- Get Invoke function getTeamsUserActivityUserCounts
- Get Invoke function getTeamsUserActivityUserDetail
- Get Invoke function getTeamsUserActivityUserDetail
- Get Invoke function getUserArchivedPrintJobs
- Get Invoke function getYammerActivityCounts
- Get Invoke function getYammerActivityUserCounts
- Get Invoke function getYammerActivityUserDetail
- Get Invoke function getYammerActivityUserDetail
- Get Invoke function getYammerDeviceUsageDistributionUserCounts
- Get Invoke function getYammerDeviceUsageUserCounts
- Get Invoke function getYammerDeviceUsageUserDetail
- Get Invoke function getYammerDeviceUsageUserDetail
- Get Invoke function getYammerGroupsActivityCounts
- Get Invoke function getYammerGroupsActivityDetail
- Get Invoke function getYammerGroupsActivityDetail
- Get Invoke function getYammerGroupsActivityGroupCounts
- Get Invoke function managedDeviceEnrollmentFailureDetails
- Get Invoke function managedDeviceEnrollmentFailureDetails
- Get Invoke function managedDeviceEnrollmentTopFailures
- Get Invoke function managedDeviceEnrollmentTopFailures
- Get Invoke function getAttackSimulationRepeatOffenders
- Get Invoke function getAttackSimulationSimulationUserCoverage
- Get Invoke function getAttackSimulationTrainingUserCoverage

</details>

<details>
<summary><b>Reports Security Reports Root</b> (3 operations)</summary>

- Delete navigation property security for reports
- Get security from reports
- Patch Update the navigation property security in reports

</details>

<details>
<summary><b>Role Management Role Management</b> (2 operations)</summary>

- Get roleManagement
- Patch Update roleManagement

</details>

<details>
<summary><b>Role Management Rbac Application</b> (134 operations)</summary>

- Delete navigation property directory for roleManagement
- Get directory from roleManagement
- Patch Update the navigation property directory in roleManagement
- Get List roleAssignmentScheduleInstances
- Post Create new navigation property to roleAssignmentScheduleInstances for roleManagement
- Delete navigation property roleAssignmentScheduleInstances for roleManagement
- Get roleAssignmentScheduleInstances from roleManagement
- Patch Update the navigation property roleAssignmentScheduleInstances in roleManagement
- Get activatedUsing from roleManagement
- Get List roleAssignmentScheduleRequests
- Post Create roleAssignmentScheduleRequests
- Delete navigation property roleAssignmentScheduleRequests for roleManagement
- Get roleAssignmentScheduleRequests from roleManagement
- Patch Update the navigation property roleAssignmentScheduleRequests in roleManagement
- Get activatedUsing from roleManagement
- Get appScope from roleManagement
- Get directoryScope from roleManagement
- Get principal from roleManagement
- Get roleDefinition from roleManagement
- Get targetSchedule from roleManagement
- Get List roleAssignmentSchedules
- Post Create new navigation property to roleAssignmentSchedules for roleManagement
- Delete navigation property roleAssignmentSchedules for roleManagement
- Get roleAssignmentSchedules from roleManagement
- Patch Update the navigation property roleAssignmentSchedules in roleManagement
- Get activatedUsing from roleManagement
- Get List unifiedRoleAssignments
- Post Create unifiedRoleAssignment
- Delete navigation property roleAssignments for roleManagement
- Get roleAssignments from roleManagement
- Patch Update the navigation property roleAssignments in roleManagement
- Delete navigation property appScope for roleManagement
- Get appScope from roleManagement
- Patch Update the navigation property appScope in roleManagement
- Get directoryScope from roleManagement
- Get principal from roleManagement
- Get roleDefinition from roleManagement
- Get List roleDefinitions
- Post Create roleDefinitions
- Delete navigation property roleDefinitions for roleManagement
- Get roleDefinitions from roleManagement
- Patch Update the navigation property roleDefinitions in roleManagement
- Get inheritsPermissionsFrom from roleManagement
- Post Create new navigation property to inheritsPermissionsFrom for roleManagement
- Delete navigation property inheritsPermissionsFrom for roleManagement
- Get inheritsPermissionsFrom from roleManagement
- Patch Update the navigation property inheritsPermissionsFrom in roleManagement
- Get List roleEligibilityScheduleInstances
- Post Create new navigation property to roleEligibilityScheduleInstances for roleManagement
- Delete navigation property roleEligibilityScheduleInstances for roleManagement
- Get roleEligibilityScheduleInstances from roleManagement
- Patch Update the navigation property roleEligibilityScheduleInstances in roleManagement
- Get List roleEligibilityScheduleRequests
- Post Create roleEligibilityScheduleRequest
- Delete navigation property roleEligibilityScheduleRequests for roleManagement
- Get roleEligibilityScheduleRequests from roleManagement
- Patch Update the navigation property roleEligibilityScheduleRequests in roleManagement
- Get appScope from roleManagement
- Get directoryScope from roleManagement
- Get principal from roleManagement
- Get roleDefinition from roleManagement
- Get targetSchedule from roleManagement
- Get List roleEligibilitySchedules
- Post Create new navigation property to roleEligibilitySchedules for roleManagement
- Delete navigation property roleEligibilitySchedules for roleManagement
- Get roleEligibilitySchedules from roleManagement
- Patch Update the navigation property roleEligibilitySchedules in roleManagement
- Delete navigation property entitlementManagement for roleManagement
- Get entitlementManagement from roleManagement
- Patch Update the navigation property entitlementManagement in roleManagement
- Get List roleAssignmentScheduleInstances
- Post Create new navigation property to roleAssignmentScheduleInstances for roleManagement
- Delete navigation property roleAssignmentScheduleInstances for roleManagement
- Get roleAssignmentScheduleInstances from roleManagement
- Patch Update the navigation property roleAssignmentScheduleInstances in roleManagement
- Get activatedUsing from roleManagement
- Get List roleAssignmentScheduleRequests
- Post Create roleAssignmentScheduleRequests
- Delete navigation property roleAssignmentScheduleRequests for roleManagement
- Get roleAssignmentScheduleRequests from roleManagement
- Patch Update the navigation property roleAssignmentScheduleRequests in roleManagement
- Get activatedUsing from roleManagement
- Get appScope from roleManagement
- Get directoryScope from roleManagement
- Get principal from roleManagement
- Get roleDefinition from roleManagement
- Get targetSchedule from roleManagement
- Get List roleAssignmentSchedules
- Post Create new navigation property to roleAssignmentSchedules for roleManagement
- Delete navigation property roleAssignmentSchedules for roleManagement
- Get roleAssignmentSchedules from roleManagement
- Patch Update the navigation property roleAssignmentSchedules in roleManagement
- Get activatedUsing from roleManagement
- Get List unifiedRoleAssignments
- Post Create unifiedRoleAssignment
- Delete navigation property roleAssignments for roleManagement
- Get roleAssignments from roleManagement
- Patch Update the navigation property roleAssignments in roleManagement
- Delete navigation property appScope for roleManagement
- Get appScope from roleManagement
- Patch Update the navigation property appScope in roleManagement
- Get directoryScope from roleManagement
- Get principal from roleManagement
- Get roleDefinition from roleManagement
- Get List roleDefinitions
- Post Create roleDefinitions
- Delete navigation property roleDefinitions for roleManagement
- Get roleDefinitions from roleManagement
- Patch Update the navigation property roleDefinitions in roleManagement
- Get inheritsPermissionsFrom from roleManagement
- Post Create new navigation property to inheritsPermissionsFrom for roleManagement
- Delete navigation property inheritsPermissionsFrom for roleManagement
- Get inheritsPermissionsFrom from roleManagement
- Patch Update the navigation property inheritsPermissionsFrom in roleManagement
- Get List roleEligibilityScheduleInstances
- Post Create new navigation property to roleEligibilityScheduleInstances for roleManagement
- Delete navigation property roleEligibilityScheduleInstances for roleManagement
- Get roleEligibilityScheduleInstances from roleManagement
- Patch Update the navigation property roleEligibilityScheduleInstances in roleManagement
- Get List roleEligibilityScheduleRequests
- Post Create roleEligibilityScheduleRequest
- Delete navigation property roleEligibilityScheduleRequests for roleManagement
- Get roleEligibilityScheduleRequests from roleManagement
- Patch Update the navigation property roleEligibilityScheduleRequests in roleManagement
- Get appScope from roleManagement
- Get directoryScope from roleManagement
- Get principal from roleManagement
- Get roleDefinition from roleManagement
- Get targetSchedule from roleManagement
- Get List roleEligibilitySchedules
- Post Create new navigation property to roleEligibilitySchedules for roleManagement
- Delete navigation property roleEligibilitySchedules for roleManagement
- Get roleEligibilitySchedules from roleManagement
- Patch Update the navigation property roleEligibilitySchedules in roleManagement

</details>

<details>
<summary><b>Role Management Functions</b> (12 operations)</summary>

- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser
- Get Invoke function filterByCurrentUser

</details>

<details>
<summary><b>Role Management Actions</b> (4 operations)</summary>

- Post Invoke action cancel
- Post Invoke action cancel
- Post Invoke action cancel
- Post Invoke action cancel

</details>

<details>
<summary><b>Schema Extensions Schema Extension</b> (5 operations)</summary>

- Get List schemaExtensions
- Post Create schemaExtension
- Delete schemaExtension
- Get schemaExtension
- Patch Update schemaExtension

</details>

<details>
<summary><b>Scoped Role Memberships Scoped Role Membership</b> (5 operations)</summary>

- Get entities from scopedRoleMemberships
- Post Add new entity to scopedRoleMemberships
- Delete entity from scopedRoleMemberships
- Get entity from scopedRoleMemberships by key
- Patch Update entity in scopedRoleMemberships

</details>

<details>
<summary><b>Search Search Entity</b> (2 operations)</summary>

- Get search
- Patch Update search

</details>

<details>
<summary><b>Search Actions</b> (1 operations)</summary>

- Post Invoke action query

</details>

<details>
<summary><b>Security Security</b> (2 operations)</summary>

- Get security
- Patch Update security

</details>

<details>
<summary><b>Security Alert</b> (9 operations)</summary>

- Get List alerts
- Post Create new navigation property to alerts for security
- Get alerts from security
- Patch Update the navigation property alerts in security
- Get List alerts v2
- Post Create new navigation property to alerts v2 for security
- Delete navigation property alerts v2 for security
- Get alerts v2 from security
- Patch Update the navigation property alerts v2 in security

</details>

<details>
<summary><b>Security Attack Simulation Root</b> (18 operations)</summary>

- Delete navigation property attackSimulation for security
- Get attackSimulation from security
- Patch Update the navigation property attackSimulation in security
- Get List simulationAutomations
- Post Create new navigation property to simulationAutomations for security
- Delete navigation property simulationAutomations for security
- Get simulationAutomations from security
- Patch Update the navigation property simulationAutomations in security
- Get List runs
- Post Create new navigation property to runs for security
- Delete navigation property runs for security
- Get runs from security
- Patch Update the navigation property runs in security
- Get List simulations
- Post Create new navigation property to simulations for security
- Delete navigation property simulations for security
- Get simulations from security
- Patch Update the navigation property simulations in security

</details>

<details>
<summary><b>Security Cases Root</b> (82 operations)</summary>

- Delete navigation property cases for security
- Get cases from security
- Patch Update the navigation property cases in security
- Get List ediscoveryCases
- Post Create ediscoveryCase
- Delete navigation property ediscoveryCases for security
- Get ediscoveryCases from security
- Patch Update the navigation property ediscoveryCases in security
- Get List ediscoveryCustodian
- Post Create custodians
- Delete navigation property custodians for security
- Get custodians from security
- Patch Update the navigation property custodians in security
- Get List lastIndexOperation
- Get List siteSources
- Post Create siteSource
- Delete navigation property siteSources for security
- Get siteSources from security
- Patch Update the navigation property siteSources in security
- Get site from security
- Get List unifiedGroupSources
- Post Create custodian unifiedGroupSource
- Delete navigation property unifiedGroupSources for security
- Get unifiedGroupSources from security
- Patch Update the navigation property unifiedGroupSources in security
- Get group from security
- Get List userSources
- Post Create custodian userSource
- Delete navigation property userSources for security
- Get userSources from security
- Patch Update the navigation property userSources in security
- Get noncustodialDataSources from security
- Post Create nonCustodialDataSources
- Delete navigation property noncustodialDataSources for security
- Get noncustodialDataSources from security
- Patch Update the navigation property noncustodialDataSources in security
- Delete navigation property dataSource for security
- Get dataSource from security
- Patch Update the navigation property dataSource in security
- Get lastIndexOperation from security
- Get List caseOperations
- Post Create new navigation property to operations for security
- Delete navigation property operations for security
- Get operations from security
- Patch Update the navigation property operations in security
- Get List reviewSets
- Post Create reviewSets
- Delete navigation property reviewSets for security
- Get reviewSets from security
- Patch Update the navigation property reviewSets in security
- Get List queries
- Post Create ediscoveryReviewSetQuery
- Delete navigation property queries for security
- Get queries from security
- Patch Update the navigation property queries in security
- Get List searches
- Post Create searches
- Delete navigation property searches for security
- Get searches from security
- Patch Update the navigation property searches in security
- Get addToReviewSetOperation from security
- Get List additionalSources
- Post Add additional sources
- Delete navigation property additionalSources for security
- Get additionalSources from security
- Patch Update the navigation property additionalSources in security
- Get List custodianSources
- Get custodianSources from security
- Get List lastEstimateStatisticsOperation
- Get noncustodialSources from security
- Get noncustodialSources from security
- Delete navigation property settings for security
- Get ediscoveryCaseSettings
- Patch Update ediscoveryCaseSettings
- Get List tags
- Post Create tags
- Delete navigation property tags for security
- Get tags from security
- Patch Update the navigation property tags in security
- Get childTags from security
- Get childTags from security
- Get parent from security

</details>

<details>
<summary><b>Security Actions</b> (21 operations)</summary>

- Post Invoke action applyHold
- Post Invoke action removeHold
- Post Invoke action activate
- Post Invoke action applyHold
- Post Invoke action release
- Post Invoke action removeHold
- Post Invoke action updateIndex
- Post Invoke action close
- Post Invoke action reopen
- Post Invoke action applyHold
- Post Invoke action removeHold
- Post Invoke action applyHold
- Post Invoke action release
- Post Invoke action removeHold
- Post Invoke action updateIndex
- Post Invoke action addToReviewSet
- Post Invoke action applyTags
- Post Invoke action estimateStatistics
- Post Invoke action purgeData
- Post Invoke action resetToDefault
- Post Invoke action runHuntingQuery

</details>

<details>
<summary><b>Security Functions</b> (1 operations)</summary>

- Get Invoke function asHierarchy

</details>

<details>
<summary><b>Security Incident</b> (7 operations)</summary>

- Get List incidents
- Post Create new navigation property to incidents for security
- Delete navigation property incidents for security
- Get incidents from security
- Patch Update the navigation property incidents in security
- Get alerts from security
- Get alerts from security

</details>

<details>
<summary><b>Security Secure Score Control Profile</b> (5 operations)</summary>

- Get List secureScoreControlProfiles
- Post Create new navigation property to secureScoreControlProfiles for security
- Delete navigation property secureScoreControlProfiles for security
- Get secureScoreControlProfiles from security
- Patch Update the navigation property secureScoreControlProfiles in security

</details>

<details>
<summary><b>Security Secure Score</b> (5 operations)</summary>

- Get List secureScores
- Post Create new navigation property to secureScores for security
- Delete navigation property secureScores for security
- Get secureScores from security
- Patch Update the navigation property secureScores in security

</details>

<details>
<summary><b>Service Principals Service Principal</b> (5 operations)</summary>

- Get List servicePrincipals
- Post Create servicePrincipal
- Delete servicePrincipal
- Get servicePrincipal
- Patch Update entity in servicePrincipals

</details>

<details>
<summary><b>Service Principals App Role Assignment</b> (10 operations)</summary>

- Get List appRoleAssignments granted for a service principal
- Post Grant an appRoleAssignment for a service principal
- Delete navigation property appRoleAssignedTo for servicePrincipals
- Get appRoleAssignedTo from servicePrincipals
- Patch Update the navigation property appRoleAssignedTo in servicePrincipals
- Get appRoleAssignments from servicePrincipals
- Post Grant an appRoleAssignment to a service principal
- Delete navigation property appRoleAssignments for servicePrincipals
- Get appRoleAssignments from servicePrincipals
- Patch Update the navigation property appRoleAssignments in servicePrincipals

</details>

<details>
<summary><b>Service Principals Claims Mapping Policy</b> (4 operations)</summary>

- Get List assigned claimsMappingPolicy
- Get List assigned claimsMappingPolicy
- Post Create new navigation property ref to claimsMappingPolicies for servicePrincipals
- Delete ref of navigation property claimsMappingPolicies for servicePrincipals

</details>

<details>
<summary><b>Service Principals Directory Object</b> (12 operations)</summary>

- Get createdObjects from servicePrincipals
- Get createdObjects from servicePrincipals
- Get memberOf from servicePrincipals
- Get memberOf from servicePrincipals
- Get ownedObjects from servicePrincipals
- Get ownedObjects from servicePrincipals
- Get owners from servicePrincipals
- Get ref of owners from servicePrincipals
- Post Create new navigation property ref to owners for servicePrincipals
- Delete ref of navigation property owners for servicePrincipals
- Get transitiveMemberOf from servicePrincipals
- Get transitiveMemberOf from servicePrincipals

</details>

<details>
<summary><b>Service Principals Delegated Permission Classification</b> (5 operations)</summary>

- Get List delegatedPermissionClassifications collection of servicePrincipal
- Post Create delegatedPermissionClassification
- Delete navigation property delegatedPermissionClassifications for servicePrincipals
- Get delegatedPermissionClassifications from servicePrincipals
- Patch Update the navigation property delegatedPermissionClassifications in servicePrincipals

</details>

<details>
<summary><b>Service Principals Endpoint</b> (5 operations)</summary>

- Get endpoints from servicePrincipals
- Post Create new navigation property to endpoints for servicePrincipals
- Delete navigation property endpoints for servicePrincipals
- Get endpoints from servicePrincipals
- Patch Update the navigation property endpoints in servicePrincipals

</details>

<details>
<summary><b>Service Principals Federated Identity Credential</b> (5 operations)</summary>

- Get federatedIdentityCredentials from servicePrincipals
- Post Create new navigation property to federatedIdentityCredentials for servicePrincipals
- Delete navigation property federatedIdentityCredentials for servicePrincipals
- Get federatedIdentityCredentials from servicePrincipals
- Patch Update the navigation property federatedIdentityCredentials in servicePrincipals

</details>

<details>
<summary><b>Service Principals Home Realm Discovery Policy</b> (4 operations)</summary>

- Get List assigned homeRealmDiscoveryPolicy
- Get List assigned homeRealmDiscoveryPolicy
- Post Create new navigation property ref to homeRealmDiscoveryPolicies for servicePrincipals
- Delete ref of navigation property homeRealmDiscoveryPolicies for servicePrincipals

</details>

<details>
<summary><b>Service Principals Actions</b> (13 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action addKey
- Post Invoke action addPassword
- Post Invoke action addTokenSigningCertificate
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action removeKey
- Post Invoke action removePassword
- Post Invoke action restore

</details>

<details>
<summary><b>Service Principals O Auth 2 Permission Grant</b> (2 operations)</summary>

- Get List oauth2PermissionGrants
- Get oauth2PermissionGrants from servicePrincipals

</details>

<details>
<summary><b>Service Principals Token Issuance Policy</b> (2 operations)</summary>

- Get tokenIssuancePolicies from servicePrincipals
- Get tokenIssuancePolicies from servicePrincipals

</details>

<details>
<summary><b>Service Principals Token Lifetime Policy</b> (2 operations)</summary>

- Get tokenLifetimePolicies from servicePrincipals
- Get tokenLifetimePolicies from servicePrincipals

</details>

<details>
<summary><b>Service Principals Functions</b> (1 operations)</summary>

- Get Invoke function delta

</details>

<details>
<summary><b>Shares Shared Drive Item</b> (5 operations)</summary>

- Get Accessing shared DriveItems
- Post Add new entity to shares
- Delete entity from shares
- Get Accessing shared DriveItems
- Patch Update entity in shares

</details>

<details>
<summary><b>Shares Drive Item</b> (10 operations)</summary>

- Get Accessing shared DriveItems
- Get content for the navigation property driveItem from shares
- Put Update content for the navigation property driveItem in shares
- Get items from shares
- Get items from shares
- Get content for the navigation property items from shares
- Put Update content for the navigation property items in shares
- Get root from shares
- Get content for the navigation property root from shares
- Put Update content for the navigation property root in shares

</details>

<details>
<summary><b>Shares List</b> (66 operations)</summary>

- Delete navigation property list for shares
- Get list from shares
- Patch Update the navigation property list in shares
- Get List columnDefinitions in a list
- Post Create a columnDefinition in a list
- Delete navigation property columns for shares
- Get columns from shares
- Patch Update the navigation property columns in shares
- Get sourceColumn from shares
- Get List contentTypes in a list
- Post Create new navigation property to contentTypes for shares
- Delete navigation property contentTypes for shares
- Get contentTypes from shares
- Patch Update the navigation property contentTypes in shares
- Get base from shares
- Get baseTypes from shares
- Get baseTypes from shares
- Get columnLinks from shares
- Post Create new navigation property to columnLinks for shares
- Delete navigation property columnLinks for shares
- Get columnLinks from shares
- Patch Update the navigation property columnLinks in shares
- Get columnPositions from shares
- Get columnPositions from shares
- Get List columnDefinitions in a content type
- Post Create a columnDefinition in a content type
- Delete navigation property columns for shares
- Get columns from shares
- Patch Update the navigation property columns in shares
- Get sourceColumn from shares
- Get drive from shares
- Get Enumerate items in a list
- Post Create a new item in a list
- Delete navigation property items for shares
- Get items from shares
- Patch Update the navigation property items in shares
- Get analytics from shares
- Get List documentSetVersions
- Post Create documentSetVersion
- Delete navigation property documentSetVersions for shares
- Get documentSetVersions from shares
- Patch Update the navigation property documentSetVersions in shares
- Get driveItem from shares
- Get content for the navigation property driveItem from shares
- Put Update content for the navigation property driveItem in shares
- Delete navigation property fields for shares
- Get fields from shares
- Patch Update listItem
- Get Listing versions of a ListItem
- Post Create new navigation property to versions for shares
- Delete navigation property versions for shares
- Get versions from shares
- Patch Update the navigation property versions in shares
- Delete navigation property fields for shares
- Get fields from shares
- Patch Update the navigation property fields in shares
- Get operations from shares
- Post Create new navigation property to operations for shares
- Delete navigation property operations for shares
- Get operations from shares
- Patch Update the navigation property operations in shares
- Get subscriptions from shares
- Post Create new navigation property to subscriptions for shares
- Delete navigation property subscriptions for shares
- Get subscriptions from shares
- Patch Update the navigation property subscriptions in shares

</details>

<details>
<summary><b>Shares Actions</b> (10 operations)</summary>

- Post Invoke action addCopy
- Post Invoke action addCopyFromContentTypeHub
- Post Invoke action associateWithHubSites
- Post Invoke action copyToDefaultContentLocation
- Post Invoke action publish
- Post Invoke action unpublish
- Post Invoke action restore
- Post Invoke action restoreVersion
- Post Invoke action reauthorize
- Post Invoke action grant

</details>

<details>
<summary><b>Shares Functions</b> (4 operations)</summary>

- Get Invoke function getCompatibleHubContentTypes
- Get Invoke function isPublished
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval

</details>

<details>
<summary><b>Shares List Item</b> (1 operations)</summary>

- Get listItem from shares

</details>

<details>
<summary><b>Shares Permission</b> (3 operations)</summary>

- Delete navigation property permission for shares
- Get permission from shares
- Patch Update the navigation property permission in shares

</details>

<details>
<summary><b>Shares Site</b> (1 operations)</summary>

- Get site from shares

</details>

<details>
<summary><b>Sites Site</b> (5 operations)</summary>

- Get Search for sites
- Get a site resource
- Patch Update entity in sites
- Get Enumerate subsites
- Get sites from sites

</details>

<details>
<summary><b>Sites Item Analytics</b> (1 operations)</summary>

- Get analytics from sites

</details>

<details>
<summary><b>Sites Column Definition</b> (8 operations)</summary>

- Get List columns in a site
- Post Create a columnDefinition in a site
- Delete navigation property columns for sites
- Get columns from sites
- Patch Update the navigation property columns in sites
- Get sourceColumn from sites
- Get externalColumns from sites
- Get externalColumns from sites

</details>

<details>
<summary><b>Sites Content Type</b> (21 operations)</summary>

- Get List contentTypes in a site
- Post Create a content type
- Delete navigation property contentTypes for sites
- Get contentTypes from sites
- Patch Update the navigation property contentTypes in sites
- Get base from sites
- Get baseTypes from sites
- Get baseTypes from sites
- Get columnLinks from sites
- Post Create new navigation property to columnLinks for sites
- Delete navigation property columnLinks for sites
- Get columnLinks from sites
- Patch Update the navigation property columnLinks in sites
- Get columnPositions from sites
- Get columnPositions from sites
- Get List columnDefinitions in a content type
- Post Create a columnDefinition in a content type
- Delete navigation property columns for sites
- Get columns from sites
- Patch Update the navigation property columns in sites
- Get sourceColumn from sites

</details>

<details>
<summary><b>Sites Actions</b> (38 operations)</summary>

- Post Invoke action add
- Post Invoke action remove
- Post Invoke action addCopy
- Post Invoke action addCopyFromContentTypeHub
- Post Invoke action associateWithHubSites
- Post Invoke action copyToDefaultContentLocation
- Post Invoke action publish
- Post Invoke action unpublish
- Post Invoke action addCopy
- Post Invoke action addCopyFromContentTypeHub
- Post Invoke action associateWithHubSites
- Post Invoke action copyToDefaultContentLocation
- Post Invoke action publish
- Post Invoke action unpublish
- Post Invoke action restore
- Post Invoke action restoreVersion
- Post Invoke action reauthorize
- Post Invoke action getNotebookFromWebUrl
- Post Invoke action copyNotebook
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action grant

</details>

<details>
<summary><b>Sites Functions</b> (16 operations)</summary>

- Get Invoke function getCompatibleHubContentTypes
- Get Invoke function isPublished
- Get Invoke function getCompatibleHubContentTypes
- Get Invoke function isPublished
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval
- Get Invoke function getActivitiesByInterval
- Get Invoke function getApplicableContentTypesForList
- Get Invoke function getByPath
- Get Invoke function getRecentNotebooks
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview

</details>

<details>
<summary><b>Sites Drive</b> (3 operations)</summary>

- Get Drive
- Get List available drives
- Get drives from sites

</details>

<details>
<summary><b>Sites Base Item</b> (2 operations)</summary>

- Get items from sites
- Get items from sites

</details>

<details>
<summary><b>Sites List</b> (68 operations)</summary>

- Get Enumerate lists in a site
- Post Create a new list
- Delete navigation property lists for sites
- Get lists from sites
- Patch Update the navigation property lists in sites
- Get List columnDefinitions in a list
- Post Create a columnDefinition in a list
- Delete navigation property columns for sites
- Get columns from sites
- Patch Update the navigation property columns in sites
- Get sourceColumn from sites
- Get List contentTypes in a list
- Post Create new navigation property to contentTypes for sites
- Delete navigation property contentTypes for sites
- Get contentTypes from sites
- Patch Update the navigation property contentTypes in sites
- Get base from sites
- Get baseTypes from sites
- Get baseTypes from sites
- Get columnLinks from sites
- Post Create new navigation property to columnLinks for sites
- Delete navigation property columnLinks for sites
- Get columnLinks from sites
- Patch Update the navigation property columnLinks in sites
- Get columnPositions from sites
- Get columnPositions from sites
- Get List columnDefinitions in a content type
- Post Create a columnDefinition in a content type
- Delete navigation property columns for sites
- Get columns from sites
- Patch Update the navigation property columns in sites
- Get sourceColumn from sites
- Get drive from sites
- Get Enumerate items in a list
- Post Create a new item in a list
- Delete navigation property items for sites
- Get items from sites
- Patch Update the navigation property items in sites
- Get analytics from sites
- Get List documentSetVersions
- Post Create documentSetVersion
- Delete navigation property documentSetVersions for sites
- Get documentSetVersions from sites
- Patch Update the navigation property documentSetVersions in sites
- Get driveItem from sites
- Get content for the navigation property driveItem from sites
- Put Update content for the navigation property driveItem in sites
- Delete navigation property fields for sites
- Get fields from sites
- Patch Update listItem
- Get Listing versions of a ListItem
- Post Create new navigation property to versions for sites
- Delete navigation property versions for sites
- Get versions from sites
- Patch Update the navigation property versions in sites
- Delete navigation property fields for sites
- Get fields from sites
- Patch Update the navigation property fields in sites
- Get operations from sites
- Post Create new navigation property to operations for sites
- Delete navigation property operations for sites
- Get operations from sites
- Patch Update the navigation property operations in sites
- Get subscriptions from sites
- Post Create new navigation property to subscriptions for sites
- Delete navigation property subscriptions for sites
- Get subscriptions from sites
- Patch Update the navigation property subscriptions in sites

</details>

<details>
<summary><b>Sites Onenote</b> (111 operations)</summary>

- Delete navigation property onenote for sites
- Get onenote from sites
- Patch Update the navigation property onenote in sites
- Get List notebooks
- Post Create notebook
- Delete navigation property notebooks for sites
- Get notebooks from sites
- Patch Update the navigation property notebooks in sites
- Get List sectionGroups
- Post Create sectionGroup
- Delete navigation property sectionGroups for sites
- Get sectionGroups from sites
- Patch Update the navigation property sectionGroups in sites
- Get parentNotebook from sites
- Get parentSectionGroup from sites
- Get List sectionGroups
- Get sectionGroups from sites
- Get List sections
- Post Create section
- Delete navigation property sections for sites
- Get sections from sites
- Patch Update the navigation property sections in sites
- Get pages from sites
- Post Create new navigation property to pages for sites
- Delete navigation property pages for sites
- Get pages from sites
- Patch Update the navigation property pages in sites
- Get content for the navigation property pages from sites
- Put Update content for the navigation property pages in sites
- Get parentNotebook from sites
- Get parentSection from sites
- Get parentNotebook from sites
- Get parentSectionGroup from sites
- Get List sections
- Post Create section
- Delete navigation property sections for sites
- Get sections from sites
- Patch Update the navigation property sections in sites
- Get pages from sites
- Post Create new navigation property to pages for sites
- Delete navigation property pages for sites
- Get pages from sites
- Patch Update the navigation property pages in sites
- Get content for the navigation property pages from sites
- Put Update content for the navigation property pages in sites
- Get parentNotebook from sites
- Get parentSection from sites
- Get parentNotebook from sites
- Get parentSectionGroup from sites
- Get operations from sites
- Post Create new navigation property to operations for sites
- Delete navigation property operations for sites
- Get operations from sites
- Patch Update the navigation property operations in sites
- Get pages from sites
- Post Create new navigation property to pages for sites
- Delete navigation property pages for sites
- Get pages from sites
- Patch Update the navigation property pages in sites
- Get content for the navigation property pages from sites
- Put Update content for the navigation property pages in sites
- Get parentNotebook from sites
- Get parentSection from sites
- Get resources from sites
- Post Create new navigation property to resources for sites
- Delete navigation property resources for sites
- Get resources from sites
- Patch Update the navigation property resources in sites
- Get content for the navigation property resources from sites
- Put Update content for the navigation property resources in sites
- Get List sectionGroups
- Post Create new navigation property to sectionGroups for sites
- Delete navigation property sectionGroups for sites
- Get sectionGroups from sites
- Patch Update the navigation property sectionGroups in sites
- Get parentNotebook from sites
- Get parentSectionGroup from sites
- Get List sectionGroups
- Get sectionGroups from sites
- Get List sections
- Post Create section
- Delete navigation property sections for sites
- Get sections from sites
- Patch Update the navigation property sections in sites
- Get pages from sites
- Post Create new navigation property to pages for sites
- Delete navigation property pages for sites
- Get pages from sites
- Patch Update the navigation property pages in sites
- Get content for the navigation property pages from sites
- Put Update content for the navigation property pages in sites
- Get parentNotebook from sites
- Get parentSection from sites
- Get parentNotebook from sites
- Get parentSectionGroup from sites
- Get List sections
- Post Create new navigation property to sections for sites
- Delete navigation property sections for sites
- Get sections from sites
- Patch Update the navigation property sections in sites
- Get pages from sites
- Post Create new navigation property to pages for sites
- Delete navigation property pages for sites
- Get pages from sites
- Patch Update the navigation property pages in sites
- Get content for the navigation property pages from sites
- Put Update content for the navigation property pages in sites
- Get parentNotebook from sites
- Get parentSection from sites
- Get parentNotebook from sites
- Get parentSectionGroup from sites

</details>

<details>
<summary><b>Sites Rich Long Running Operation</b> (5 operations)</summary>

- Get List operations on a site
- Post Create new navigation property to operations for sites
- Delete navigation property operations for sites
- Get operations from sites
- Patch Update the navigation property operations in sites

</details>

<details>
<summary><b>Sites Permission</b> (5 operations)</summary>

- Get List permissions
- Post Create permission
- Delete navigation property permissions for sites
- Get permissions from sites
- Patch Update the navigation property permissions in sites

</details>

<details>
<summary><b>Sites Store</b> (444 operations)</summary>

- Delete navigation property termStore for sites
- Get store
- Patch Update store
- Get List termStore groups
- Post Create termStore group
- Delete navigation property groups for sites
- Get groups from sites
- Patch Update the navigation property groups in sites
- Get List sets
- Post Create new navigation property to sets for sites
- Delete navigation property sets for sites
- Get sets from sites
- Patch Update the navigation property sets in sites
- Get List children
- Post Create term
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Delete navigation property parentGroup for sites
- Get parentGroup from sites
- Patch Update the navigation property parentGroup in sites
- Get List relations
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get terms from sites
- Post Create new navigation property to terms for sites
- Delete navigation property terms for sites
- Get terms from sites
- Patch Update the navigation property terms in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get sets from sites
- Post Create new navigation property to sets for sites
- Delete navigation property sets for sites
- Get sets from sites
- Patch Update the navigation property sets in sites
- Get List children
- Post Create term
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Delete navigation property parentGroup for sites
- Get parentGroup from sites
- Patch Update the navigation property parentGroup in sites
- Get List sets
- Post Create new navigation property to sets for sites
- Delete navigation property sets for sites
- Get sets from sites
- Patch Update the navigation property sets in sites
- Get List children
- Post Create term
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get List relations
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get terms from sites
- Post Create new navigation property to terms for sites
- Delete navigation property terms for sites
- Get terms from sites
- Patch Update the navigation property terms in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get List relations
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get terms from sites
- Post Create new navigation property to terms for sites
- Delete navigation property terms for sites
- Get terms from sites
- Patch Update the navigation property terms in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get termStores from sites
- Post Create new navigation property to termStores for sites
- Delete navigation property termStores for sites
- Get termStores from sites
- Patch Update the navigation property termStores in sites
- Get List termStore groups
- Post Create termStore group
- Delete navigation property groups for sites
- Get groups from sites
- Patch Update the navigation property groups in sites
- Get List sets
- Post Create new navigation property to sets for sites
- Delete navigation property sets for sites
- Get sets from sites
- Patch Update the navigation property sets in sites
- Get List children
- Post Create term
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Delete navigation property parentGroup for sites
- Get parentGroup from sites
- Patch Update the navigation property parentGroup in sites
- Get List relations
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get terms from sites
- Post Create new navigation property to terms for sites
- Delete navigation property terms for sites
- Get terms from sites
- Patch Update the navigation property terms in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get sets from sites
- Post Create new navigation property to sets for sites
- Delete navigation property sets for sites
- Get sets from sites
- Patch Update the navigation property sets in sites
- Get List children
- Post Create term
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Delete navigation property parentGroup for sites
- Get parentGroup from sites
- Patch Update the navigation property parentGroup in sites
- Get List sets
- Post Create new navigation property to sets for sites
- Delete navigation property sets for sites
- Get sets from sites
- Patch Update the navigation property sets in sites
- Get List children
- Post Create term
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get List relations
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get terms from sites
- Post Create new navigation property to terms for sites
- Delete navigation property terms for sites
- Get terms from sites
- Patch Update the navigation property terms in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get List relations
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get terms from sites
- Post Create new navigation property to terms for sites
- Delete navigation property terms for sites
- Get terms from sites
- Patch Update the navigation property terms in sites
- Get children from sites
- Post Create new navigation property to children for sites
- Delete navigation property children for sites
- Get children from sites
- Patch Update the navigation property children in sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites
- Get relations from sites
- Post Create new navigation property to relations for sites
- Delete navigation property relations for sites
- Get relations from sites
- Patch Update the navigation property relations in sites
- Get fromTerm from sites
- Get set from sites
- Get toTerm from sites
- Get set from sites

</details>

<details>
<summary><b>Solutions Solutions Root</b> (2 operations)</summary>

- Get solutions
- Patch Update solutions

</details>

<details>
<summary><b>Solutions Booking Business</b> (35 operations)</summary>

- Get List bookingBusinesses
- Post Create bookingBusiness
- Delete navigation property bookingBusinesses for solutions
- Get bookingBusinesses from solutions
- Patch Update the navigation property bookingBusinesses in solutions
- Get List appointments
- Post Create bookingAppointment
- Delete navigation property appointments for solutions
- Get appointments from solutions
- Patch Update the navigation property appointments in solutions
- Get List business calendarView
- Post Create new navigation property to calendarView for solutions
- Delete navigation property calendarView for solutions
- Get calendarView from solutions
- Patch Update the navigation property calendarView in solutions
- Get List customQuestions
- Post Create bookingCustomQuestion
- Delete navigation property customQuestions for solutions
- Get customQuestions from solutions
- Patch Update the navigation property customQuestions in solutions
- Get List customers
- Post Create bookingCustomer
- Delete navigation property customers for solutions
- Get customers from solutions
- Patch Update the navigation property customers in solutions
- Get List services
- Post Create bookingService
- Delete navigation property services for solutions
- Get services from solutions
- Patch Update the navigation property services in solutions
- Get List staffMembers
- Post Create bookingStaffMember
- Delete navigation property staffMembers for solutions
- Get staffMembers from solutions
- Patch Update the navigation property staffMembers in solutions

</details>

<details>
<summary><b>Solutions Actions</b> (5 operations)</summary>

- Post Invoke action cancel
- Post Invoke action cancel
- Post Invoke action getStaffAvailability
- Post Invoke action publish
- Post Invoke action unpublish

</details>

<details>
<summary><b>Solutions Booking Currency</b> (5 operations)</summary>

- Get List bookingCurrencies
- Post Create new navigation property to bookingCurrencies for solutions
- Delete navigation property bookingCurrencies for solutions
- Get bookingCurrencies from solutions
- Patch Update the navigation property bookingCurrencies in solutions

</details>

<details>
<summary><b>Subscribed Skus Subscribed Sku</b> (5 operations)</summary>

- Get List subscribedSkus
- Post Add new entity to subscribedSkus
- Delete entity from subscribedSkus
- Get subscribedSku
- Patch Update entity in subscribedSkus

</details>

<details>
<summary><b>Subscriptions Subscription</b> (5 operations)</summary>

- Get List subscriptions
- Post Create subscription
- Delete subscription
- Get subscription
- Patch Update subscription

</details>

<details>
<summary><b>Subscriptions Actions</b> (1 operations)</summary>

- Post Invoke action reauthorize

</details>

<details>
<summary><b>Teams Team</b> (5 operations)</summary>

- Get team
- Post Create team
- Delete entity from teams
- Get team
- Patch Update team

</details>

<details>
<summary><b>Teams Channel</b> (94 operations)</summary>

- Get List allChannels
- Get allChannels from teams
- Get List channels
- Post Create channel
- Delete navigation property channels for teams
- Get channels from teams
- Patch Update the navigation property channels in teams
- Get filesFolder
- Get content for the navigation property filesFolder from teams
- Put Update content for the navigation property filesFolder in teams
- Get List members of a channel
- Post Add conversationMember
- Delete navigation property members for teams
- Get members from teams
- Patch Update the navigation property members in teams
- Get List channel messages
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for teams
- Get messages from teams
- Patch Update the navigation property messages in teams
- Get List hostedContents
- Post Create new navigation property to hostedContents for teams
- Delete navigation property hostedContents for teams
- Get hostedContents from teams
- Patch Update the navigation property hostedContents in teams
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for teams
- Get replies from teams
- Patch Update the navigation property replies in teams
- Get List hostedContents
- Post Create new navigation property to hostedContents for teams
- Delete navigation property hostedContents for teams
- Get hostedContents from teams
- Patch Update the navigation property hostedContents in teams
- Get List sharedWithChannelTeamInfo
- Post Create new navigation property to sharedWithTeams for teams
- Delete navigation property sharedWithTeams for teams
- Get sharedWithTeams from teams
- Patch Update the navigation property sharedWithTeams in teams
- Get List allowedMembers
- Get allowedMembers from teams
- Get List tabs in channel
- Post Create new navigation property to tabs for teams
- Delete navigation property tabs for teams
- Get tabs from teams
- Patch Update the navigation property tabs in teams
- Get teamsApp from teams
- Get List incomingChannels
- Get incomingChannels from teams
- Delete navigation property primaryChannel for teams
- Get primaryChannel
- Patch Update the navigation property primaryChannel in teams
- Get filesFolder
- Get content for the navigation property filesFolder from teams
- Put Update content for the navigation property filesFolder in teams
- Get List members of a channel
- Post Add conversationMember
- Delete navigation property members for teams
- Get members from teams
- Patch Update the navigation property members in teams
- Get List channel messages
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for teams
- Get messages from teams
- Patch Update the navigation property messages in teams
- Get List hostedContents
- Post Create new navigation property to hostedContents for teams
- Delete navigation property hostedContents for teams
- Get hostedContents from teams
- Patch Update the navigation property hostedContents in teams
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for teams
- Get replies from teams
- Patch Update the navigation property replies in teams
- Get List hostedContents
- Post Create new navigation property to hostedContents for teams
- Delete navigation property hostedContents for teams
- Get hostedContents from teams
- Patch Update the navigation property hostedContents in teams
- Get List sharedWithChannelTeamInfo
- Post Create new navigation property to sharedWithTeams for teams
- Delete navigation property sharedWithTeams for teams
- Get sharedWithTeams from teams
- Patch Update the navigation property sharedWithTeams in teams
- Get List allowedMembers
- Get allowedMembers from teams
- Get List tabs in channel
- Post Create new navigation property to tabs for teams
- Delete navigation property tabs for teams
- Get tabs from teams
- Patch Update the navigation property tabs in teams
- Get teamsApp from teams

</details>

<details>
<summary><b>Teams Actions</b> (24 operations)</summary>

- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action completeMigration
- Post Invoke action provisionEmail
- Post Invoke action removeEmail
- Post Invoke action upgrade
- Post Invoke action add
- Post Invoke action archive
- Post Invoke action clone
- Post Invoke action completeMigration
- Post Invoke action sendActivityNotification
- Post Invoke action unarchive
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action completeMigration
- Post Invoke action provisionEmail
- Post Invoke action removeEmail
- Post Invoke action share

</details>

<details>
<summary><b>Teams Functions</b> (8 operations)</summary>

- Get Invoke function getAllMessages
- Get Invoke function getAllMessages
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function doesUserHaveAccess
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function doesUserHaveAccess

</details>

<details>
<summary><b>Teams Group</b> (1 operations)</summary>

- Get group from teams

</details>

<details>
<summary><b>Teams Teams App Installation</b> (7 operations)</summary>

- Get List apps in team
- Post Add app to team
- Delete navigation property installedApps for teams
- Get installedApps from teams
- Patch Update the navigation property installedApps in teams
- Get teamsApp from teams
- Get teamsAppDefinition from teams

</details>

<details>
<summary><b>Teams Conversation Member</b> (5 operations)</summary>

- Get List members of team
- Post Add member to team
- Delete navigation property members for teams
- Get members from teams
- Patch Update the navigation property members in teams

</details>

<details>
<summary><b>Teams Teams Async Operation</b> (5 operations)</summary>

- Get operations from teams
- Post Create new navigation property to operations for teams
- Delete navigation property operations for teams
- Get operations from teams
- Patch Update the navigation property operations in teams

</details>

<details>
<summary><b>Teams Profile Photo</b> (5 operations)</summary>

- Delete navigation property photo for teams
- Get photo from teams
- Patch Update the navigation property photo in teams
- Get media content for the navigation property photo from teams
- Put Update media content for the navigation property photo in teams

</details>

<details>
<summary><b>Teams Schedule</b> (48 operations)</summary>

- Delete navigation property schedule for teams
- Get schedule
- Put Update the navigation property schedule in teams
- Get List offerShiftRequest
- Post Create new navigation property to offerShiftRequests for teams
- Delete navigation property offerShiftRequests for teams
- Get offerShiftRequests from teams
- Patch Update the navigation property offerShiftRequests in teams
- Get List openShiftChangeRequests
- Post Create openShiftChangeRequest
- Delete navigation property openShiftChangeRequests for teams
- Get openShiftChangeRequests from teams
- Patch Update the navigation property openShiftChangeRequests in teams
- Get List openShifts
- Post Create new navigation property to openShifts for teams
- Delete navigation property openShifts for teams
- Get openShifts from teams
- Patch Update the navigation property openShifts in teams
- Get List scheduleGroups
- Post Create schedulingGroup
- Delete navigation property schedulingGroups for teams
- Get schedulingGroups from teams
- Patch Update the navigation property schedulingGroups in teams
- Get List shifts
- Post Create shift
- Delete navigation property shifts for teams
- Get shifts from teams
- Patch Update the navigation property shifts in teams
- Get List swapShiftsChangeRequest
- Post Create swapShiftsChangeRequest
- Delete navigation property swapShiftsChangeRequests for teams
- Get swapShiftsChangeRequests from teams
- Patch Update the navigation property swapShiftsChangeRequests in teams
- Get List timeOffReasons
- Post Create timeOffReason
- Delete navigation property timeOffReasons for teams
- Get timeOffReasons from teams
- Patch Update the navigation property timeOffReasons in teams
- Get List timeOffRequest
- Post Create new navigation property to timeOffRequests for teams
- Delete navigation property timeOffRequests for teams
- Get timeOffRequests from teams
- Patch Update the navigation property timeOffRequests in teams
- Get List timesOff
- Post Create timeOff
- Delete navigation property timesOff for teams
- Get timesOff from teams
- Patch Update the navigation property timesOff in teams

</details>

<details>
<summary><b>Teams Teamwork Tag</b> (10 operations)</summary>

- Get List teamworkTags
- Post Create teamworkTag
- Delete navigation property tags for teams
- Get tags from teams
- Patch Update the navigation property tags in teams
- Get List members in a teamworkTag
- Post Create teamworkTagMember
- Delete navigation property members for teams
- Get members from teams
- Patch Update the navigation property members in teams

</details>

<details>
<summary><b>Teams Teams Template</b> (1 operations)</summary>

- Get template from teams

</details>

<details>
<summary><b>Teams Templates Teams Template</b> (5 operations)</summary>

- Get entities from teamsTemplates
- Post Add new entity to teamsTemplates
- Delete entity from teamsTemplates
- Get entity from teamsTemplates by key
- Patch Update entity in teamsTemplates

</details>

<details>
<summary><b>Teamwork Teamwork</b> (2 operations)</summary>

- Get teamwork
- Patch Update teamwork

</details>

<details>
<summary><b>Teamwork Actions</b> (1 operations)</summary>

- Post Invoke action sendActivityNotificationToRecipients

</details>

<details>
<summary><b>Teamwork Workforce Integration</b> (5 operations)</summary>

- Get List workforceIntegrations
- Post Create workforceIntegration
- Delete navigation property workforceIntegrations for teamwork
- Get workforceIntegrations from teamwork
- Patch Update the navigation property workforceIntegrations in teamwork

</details>

<details>
<summary><b>Tenant Relationships Tenant Relationship</b> (2 operations)</summary>

- Get tenantRelationships
- Patch Update tenantRelationships

</details>

<details>
<summary><b>Tenant Relationships Delegated Admin Customer</b> (10 operations)</summary>

- Get List delegatedAdminCustomers
- Post Create new navigation property to delegatedAdminCustomers for tenantRelationships
- Delete navigation property delegatedAdminCustomers for tenantRelationships
- Get delegatedAdminCustomers from tenantRelationships
- Patch Update the navigation property delegatedAdminCustomers in tenantRelationships
- Get List serviceManagementDetails
- Post Create new navigation property to serviceManagementDetails for tenantRelationships
- Delete navigation property serviceManagementDetails for tenantRelationships
- Get serviceManagementDetails from tenantRelationships
- Patch Update the navigation property serviceManagementDetails in tenantRelationships

</details>

<details>
<summary><b>Tenant Relationships Delegated Admin Relationship</b> (20 operations)</summary>

- Get List delegatedAdminRelationships
- Post Create delegatedAdminRelationship
- Delete navigation property delegatedAdminRelationships for tenantRelationships
- Get delegatedAdminRelationships from tenantRelationships
- Patch Update the navigation property delegatedAdminRelationships in tenantRelationships
- Get List accessAssignments
- Post Create accessAssignments
- Delete navigation property accessAssignments for tenantRelationships
- Get accessAssignments from tenantRelationships
- Patch Update the navigation property accessAssignments in tenantRelationships
- Get List operations
- Post Create new navigation property to operations for tenantRelationships
- Delete navigation property operations for tenantRelationships
- Get operations from tenantRelationships
- Patch Update the navigation property operations in tenantRelationships
- Get List requests
- Post Create requests
- Delete navigation property requests for tenantRelationships
- Get requests from tenantRelationships
- Patch Update the navigation property requests in tenantRelationships

</details>

<details>
<summary><b>Users User</b> (5 operations)</summary>

- Get user
- Post Create User
- Delete a user
- Get user
- Patch Update user

</details>

<details>
<summary><b>Users User Activity</b> (11 operations)</summary>

- Get activities from users
- Post Create new navigation property to activities for users
- Delete navigation property activities for users
- Get activities from users
- Patch Update the navigation property activities in users
- Get historyItems from users
- Post Create new navigation property to historyItems for users
- Delete navigation property historyItems for users
- Get historyItems from users
- Patch Update the navigation property historyItems in users
- Get activity from users

</details>

<details>
<summary><b>Users Functions</b> (59 operations)</summary>

- Get Invoke function delta
- Get Invoke function recent
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function allowedCalendarSharingRoles
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function allowedCalendarSharingRoles
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function allowedCalendarSharingRoles
- Get Invoke function getAllMessages
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function getAllMessages
- Get Invoke function getAllMessages
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function doesUserHaveAccess
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function doesUserHaveAccess
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function delta
- Get Invoke function exportDeviceAndAppManagementData
- Get Invoke function exportDeviceAndAppManagementData
- Get Invoke function getManagedAppDiagnosticStatuses
- Get Invoke function getManagedAppPolicies
- Get Invoke function getManagedDevicesWithAppFailures
- Get Invoke function reminderView
- Get Invoke function getRecentNotebooks
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function preview
- Get Invoke function supportedLanguages
- Get Invoke function supportedTimeZones
- Get Invoke function supportedTimeZones
- Get Invoke function delta
- Get Invoke function delta

</details>

<details>
<summary><b>Users Agreement Acceptance</b> (2 operations)</summary>

- Get List agreementAcceptances
- Get agreementAcceptances from users

</details>

<details>
<summary><b>Users App Role Assignment</b> (5 operations)</summary>

- Get appRoleAssignments from users
- Post Grant an appRoleAssignment to a user
- Delete navigation property appRoleAssignments for users
- Get appRoleAssignments from users
- Patch Update the navigation property appRoleAssignments in users

</details>

<details>
<summary><b>Users Authentication</b> (43 operations)</summary>

- Delete navigation property authentication for users
- Get authentication from users
- Patch Update the navigation property authentication in users
- Get List emailMethods
- Post Create emailMethod
- Delete navigation property emailMethods for users
- Get emailMethods from users
- Patch Update the navigation property emailMethods in users
- Get fido2Methods from users
- Delete navigation property fido2Methods for users
- Get fido2Methods from users
- Get List methods
- Post Create new navigation property to methods for users
- Get methods from users
- Patch Update the navigation property methods in users
- Get List microsoftAuthenticatorAuthenticationMethods
- Delete navigation property microsoftAuthenticatorMethods for users
- Get microsoftAuthenticatorMethods from users
- Get device from users
- Get operations from users
- Post Create new navigation property to operations for users
- Delete navigation property operations for users
- Get operations from users
- Patch Update the navigation property operations in users
- Get List passwordMethods
- Post Create new navigation property to passwordMethods for users
- Get passwordMethods from users
- Get List phoneMethods
- Post Create phoneMethod
- Delete navigation property phoneMethods for users
- Get phoneMethods from users
- Patch Update the navigation property phoneMethods in users
- Get List softwareOathMethods
- Delete navigation property softwareOathMethods for users
- Get softwareOathMethods from users
- Get List temporaryAccessPassMethods
- Post Create temporaryAccessPassMethod
- Delete navigation property temporaryAccessPassMethods for users
- Get temporaryAccessPassMethods from users
- Get List windowsHelloForBusinessAuthenticationMethods
- Delete navigation property windowsHelloForBusinessMethods for users
- Get windowsHelloForBusinessMethods from users
- Get device from users

</details>

<details>
<summary><b>Users Actions</b> (267 operations)</summary>

- Post Invoke action getAvailableExtensionProperties
- Post Invoke action getByIds
- Post Invoke action validateProperties
- Post Invoke action resetPassword
- Post Invoke action disableSmsSignIn
- Post Invoke action enableSmsSignIn
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action getSchedule
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action getSchedule
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action getSchedule
- Post Invoke action upgrade
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action hideForUser
- Post Invoke action markChatReadForUser
- Post Invoke action markChatUnreadForUser
- Post Invoke action sendActivityNotification
- Post Invoke action unhideForUser
- Post Invoke action createUploadSession
- Post Invoke action createUploadSession
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action accept
- Post Invoke action cancel
- Post Invoke action decline
- Post Invoke action dismissReminder
- Post Invoke action forward
- Post Invoke action snoozeReminder
- Post Invoke action tentativelyAccept
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action completeMigration
- Post Invoke action provisionEmail
- Post Invoke action removeEmail
- Post Invoke action upgrade
- Post Invoke action add
- Post Invoke action archive
- Post Invoke action clone
- Post Invoke action completeMigration
- Post Invoke action sendActivityNotification
- Post Invoke action unarchive
- Post Invoke action add
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action softDelete
- Post Invoke action undoSoftDelete
- Post Invoke action completeMigration
- Post Invoke action provisionEmail
- Post Invoke action removeEmail
- Post Invoke action share
- Post Invoke action createUploadSession
- Post Invoke action copy
- Post Invoke action createForward
- Post Invoke action createReply
- Post Invoke action createReplyAll
- Post Invoke action forward
- Post Invoke action move
- Post Invoke action reply
- Post Invoke action replyAll
- Post Invoke action send
- Post Invoke action copy
- Post Invoke action move
- Post Invoke action createUploadSession
- Post Invoke action copy
- Post Invoke action createForward
- Post Invoke action createReply
- Post Invoke action createReplyAll
- Post Invoke action forward
- Post Invoke action move
- Post Invoke action reply
- Post Invoke action replyAll
- Post Invoke action send
- Post Invoke action copy
- Post Invoke action move
- Post Invoke action bypassActivationLock
- Post Invoke action cleanWindowsDevice
- Post Invoke action deleteUserFromSharedAppleDevice
- Post Invoke action disableLostMode
- Post Invoke action locateDevice
- Post Invoke action logoutSharedAppleDeviceActiveUser
- Post Invoke action rebootNow
- Post Invoke action recoverPasscode
- Post Invoke action remoteLock
- Post Invoke action requestRemoteAssistance
- Post Invoke action resetPasscode
- Post Invoke action retire
- Post Invoke action shutDown
- Post Invoke action syncDevice
- Post Invoke action updateWindowsDeviceAccount
- Post Invoke action windowsDefenderScan
- Post Invoke action windowsDefenderUpdateSignatures
- Post Invoke action wipe
- Post Invoke action createUploadSession
- Post Invoke action copy
- Post Invoke action createForward
- Post Invoke action createReply
- Post Invoke action createReplyAll
- Post Invoke action forward
- Post Invoke action move
- Post Invoke action reply
- Post Invoke action replyAll
- Post Invoke action send
- Post Invoke action assignLicense
- Post Invoke action changePassword
- Post Invoke action checkMemberGroups
- Post Invoke action checkMemberObjects
- Post Invoke action exportPersonalData
- Post Invoke action findMeetingTimes
- Post Invoke action getMailTips
- Post Invoke action getMemberGroups
- Post Invoke action getMemberObjects
- Post Invoke action removeAllDevicesFromManagement
- Post Invoke action reprocessLicenseAssignment
- Post Invoke action restore
- Post Invoke action revokeSignInSessions
- Post Invoke action sendMail
- Post Invoke action translateExchangeIds
- Post Invoke action wipeManagedAppRegistrationsByDeviceTag
- Post Invoke action getNotebookFromWebUrl
- Post Invoke action copyNotebook
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action copyToNotebook
- Post Invoke action copyToSectionGroup
- Post Invoke action copyToSection
- Post Invoke action onenotePatchContent
- Post Invoke action createOrGet
- Post Invoke action clearPresence
- Post Invoke action clearUserPreferredPresence
- Post Invoke action setPresence
- Post Invoke action setUserPreferredPresence
- Post Invoke action sendActivityNotification
- Post Invoke action createUploadSession

</details>

<details>
<summary><b>Users Calendar</b> (219 operations)</summary>

- Get calendar
- Patch Update calendar
- Get calendarPermissions from users
- Post Create calendarPermission
- Delete navigation property calendarPermissions for users
- Get calendarPermissions from users
- Patch Update the navigation property calendarPermissions in users
- Get calendarView from users
- Get calendarView from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List instances
- Get instances from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get List events
- Post Create event
- Delete navigation property events for users
- Get events from users
- Patch Update the navigation property events in users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List instances
- Get instances from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get List calendars
- Post Create calendar
- Delete navigation property calendars for users
- Get calendars from users
- Patch Update the navigation property calendars in users
- Get calendarPermissions from users
- Post Create calendarPermission
- Delete navigation property calendarPermissions for users
- Get calendarPermissions from users
- Patch Update the navigation property calendarPermissions in users
- Get calendarView from users
- Get calendarView from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List instances
- Get instances from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get List events
- Post Create event
- Delete navigation property events for users
- Get events from users
- Patch Update the navigation property events in users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List instances
- Get instances from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users

</details>

<details>
<summary><b>Users Calendar Group</b> (116 operations)</summary>

- Get List calendarGroups
- Post Create CalendarGroup
- Delete navigation property calendarGroups for users
- Get calendarGroups from users
- Patch Update the navigation property calendarGroups in users
- Get List calendars
- Post Create Calendar
- Delete navigation property calendars for users
- Get calendars from users
- Patch Update the navigation property calendars in users
- Get calendarPermissions from users
- Post Create calendarPermission
- Delete navigation property calendarPermissions for users
- Get calendarPermissions from users
- Patch Update the navigation property calendarPermissions in users
- Get List calendarView
- Get calendarView from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List instances
- Get instances from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get List events
- Post Create event
- Delete navigation property events for users
- Get events from users
- Patch Update the navigation property events in users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List instances
- Get instances from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users

</details>

<details>
<summary><b>Users Event</b> (91 operations)</summary>

- Get calendarView from users
- Get calendarView from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List instances
- Get instances from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get List events
- Post Create Event
- Delete navigation property events for users
- Get events from users
- Patch Update the navigation property events in users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List instances
- Get instances from users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get calendar from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users

</details>

<details>
<summary><b>Users Chat</b> (52 operations)</summary>

- Get List chats
- Post Create new navigation property to chats for users
- Delete navigation property chats for users
- Get chats from users
- Patch Update the navigation property chats in users
- Get List apps in chat
- Post Add app to chat
- Delete navigation property installedApps for users
- Get installedApps from users
- Patch Update the navigation property installedApps in users
- Get teamsApp from users
- Get teamsAppDefinition from users
- Delete navigation property lastMessagePreview for users
- Get lastMessagePreview from users
- Patch Update the navigation property lastMessagePreview in users
- Get List members of a chat
- Post Add member to a chat
- Delete navigation property members for users
- Get members from users
- Patch Update the navigation property members in users
- Get List messages in a chat
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for users
- Get messages from users
- Patch Update the navigation property messages in users
- Get List hostedContents
- Post Create new navigation property to hostedContents for users
- Delete navigation property hostedContents for users
- Get hostedContents from users
- Patch Update the navigation property hostedContents in users
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for users
- Get replies from users
- Patch Update the navigation property replies in users
- Get List hostedContents
- Post Create new navigation property to hostedContents for users
- Delete navigation property hostedContents for users
- Get hostedContents from users
- Patch Update the navigation property hostedContents in users
- Get List pinnedChatMessages in a chat
- Post Pin a message in a chat
- Delete navigation property pinnedMessages for users
- Get pinnedMessages from users
- Patch Update the navigation property pinnedMessages in users
- Get message from users
- Get List tabs in chat
- Post Add tab to chat
- Delete navigation property tabs for users
- Get tabs from users
- Patch Update the navigation property tabs in users
- Get teamsApp from users

</details>

<details>
<summary><b>Users Contact Folder</b> (78 operations)</summary>

- Get List contactFolders
- Post Create ContactFolder
- Delete navigation property contactFolders for users
- Get contactFolders from users
- Patch Update the navigation property contactFolders in users
- Get List childFolders
- Post Create ContactFolder
- Delete navigation property childFolders for users
- Get childFolders from users
- Patch Update the navigation property childFolders in users
- Get List contacts
- Post Create contact
- Delete navigation property contacts for users
- Get contacts from users
- Patch Update the navigation property contacts in users
- Get extensions from users
- Post Create new navigation property to extensions for users
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get photo from users
- Patch Update the navigation property photo in users
- Get media content for the navigation property photo from users
- Put Update media content for the navigation property photo in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get List contacts
- Post Create contact
- Delete navigation property contacts for users
- Get contacts from users
- Patch Update the navigation property contacts in users
- Get extensions from users
- Post Create new navigation property to extensions for users
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get photo from users
- Patch Update the navigation property photo in users
- Get media content for the navigation property photo from users
- Put Update media content for the navigation property photo in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users

</details>

<details>
<summary><b>Users Contact</b> (24 operations)</summary>

- Get List contacts
- Post Create contact
- Delete navigation property contacts for users
- Get contacts from users
- Patch Update the navigation property contacts in users
- Get extensions from users
- Post Create new navigation property to extensions for users
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get photo from users
- Patch Update the navigation property photo in users
- Get media content for the navigation property photo from users
- Put Update media content for the navigation property photo in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users

</details>

<details>
<summary><b>Users Directory Object</b> (18 operations)</summary>

- Get List createdObjects
- Get createdObjects from users
- Get directReports from users
- Get directReports from users
- Get List manager
- Delete ref of navigation property manager for users
- Get List manager
- Put Update the ref of navigation property manager in users
- Get memberOf from users
- Get memberOf from users
- Get ownedDevices from users
- Get ownedDevices from users
- Get ownedObjects from users
- Get ownedObjects from users
- Get registeredDevices from users
- Get registeredDevices from users
- Get transitiveMemberOf from users
- Get transitiveMemberOf from users

</details>

<details>
<summary><b>Users Device Management Troubleshooting Event</b> (5 operations)</summary>

- Get deviceManagementTroubleshootingEvents from users
- Post Create new navigation property to deviceManagementTroubleshootingEvents for users
- Delete navigation property deviceManagementTroubleshootingEvents for users
- Get deviceManagementTroubleshootingEvents from users
- Patch Update the navigation property deviceManagementTroubleshootingEvents in users

</details>

<details>
<summary><b>Users Drive</b> (3 operations)</summary>

- Get Drive
- Get List available drives
- Get drives from users

</details>

<details>
<summary><b>Users Extension</b> (5 operations)</summary>

- Get extensions from users
- Post Create new navigation property to extensions for users
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users

</details>

<details>
<summary><b>Users Site</b> (2 operations)</summary>

- Get List followed sites
- Get followedSites from users

</details>

<details>
<summary><b>Users Inference Classification</b> (7 operations)</summary>

- Get inferenceClassification from users
- Patch Update the navigation property inferenceClassification in users
- Get List overrides
- Post Create inferenceClassificationOverride
- Delete navigation property overrides for users
- Get overrides from users
- Patch Update the navigation property overrides in users

</details>

<details>
<summary><b>Users Office Graph Insights</b> (22 operations)</summary>

- Delete navigation property insights for users
- Get insights from users
- Patch Update the navigation property insights in users
- Get shared from users
- Post Create new navigation property to shared for users
- Delete navigation property shared for users
- Get shared from users
- Patch Update the navigation property shared in users
- Get lastSharedMethod from users
- Get resource from users
- Get trending from users
- Post Create new navigation property to trending for users
- Delete navigation property trending for users
- Get trending from users
- Patch Update the navigation property trending in users
- Get resource from users
- Get List used
- Post Create new navigation property to used for users
- Delete navigation property used for users
- Get used from users
- Patch Update the navigation property used in users
- Get resource from users

</details>

<details>
<summary><b>Users Team</b> (181 operations)</summary>

- Get List joinedTeams
- Post Create new navigation property to joinedTeams for users
- Delete navigation property joinedTeams for users
- Get joinedTeams from users
- Patch Update the navigation property joinedTeams in users
- Get List allChannels
- Get allChannels from users
- Get List channels
- Post Create channel
- Delete navigation property channels for users
- Get channels from users
- Patch Update the navigation property channels in users
- Get filesFolder
- Get content for the navigation property filesFolder from users
- Put Update content for the navigation property filesFolder in users
- Get List members of a channel
- Post Add conversationMember
- Delete navigation property members for users
- Get members from users
- Patch Update the navigation property members in users
- Get List channel messages
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for users
- Get messages from users
- Patch Update the navigation property messages in users
- Get List hostedContents
- Post Create new navigation property to hostedContents for users
- Delete navigation property hostedContents for users
- Get hostedContents from users
- Patch Update the navigation property hostedContents in users
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for users
- Get replies from users
- Patch Update the navigation property replies in users
- Get List hostedContents
- Post Create new navigation property to hostedContents for users
- Delete navigation property hostedContents for users
- Get hostedContents from users
- Patch Update the navigation property hostedContents in users
- Get List sharedWithChannelTeamInfo
- Post Create new navigation property to sharedWithTeams for users
- Delete navigation property sharedWithTeams for users
- Get sharedWithTeams from users
- Patch Update the navigation property sharedWithTeams in users
- Get List allowedMembers
- Get allowedMembers from users
- Get List tabs in channel
- Post Create new navigation property to tabs for users
- Delete navigation property tabs for users
- Get tabs from users
- Patch Update the navigation property tabs in users
- Get teamsApp from users
- Get group from users
- Get List incomingChannels
- Get incomingChannels from users
- Get List apps in team
- Post Add app to team
- Delete navigation property installedApps for users
- Get installedApps from users
- Patch Update the navigation property installedApps in users
- Get teamsApp from users
- Get teamsAppDefinition from users
- Get List members of team
- Post Add member to team
- Delete navigation property members for users
- Get members from users
- Patch Update the navigation property members in users
- Get operations from users
- Post Create new navigation property to operations for users
- Delete navigation property operations for users
- Get operations from users
- Patch Update the navigation property operations in users
- Delete navigation property photo for users
- Get photo from users
- Patch Update the navigation property photo in users
- Get media content for the navigation property photo from users
- Put Update media content for the navigation property photo in users
- Delete navigation property primaryChannel for users
- Get primaryChannel
- Patch Update the navigation property primaryChannel in users
- Get filesFolder
- Get content for the navigation property filesFolder from users
- Put Update content for the navigation property filesFolder in users
- Get List members of a channel
- Post Add conversationMember
- Delete navigation property members for users
- Get members from users
- Patch Update the navigation property members in users
- Get List channel messages
- Post Send chatMessage in a channel or a chat
- Delete navigation property messages for users
- Get messages from users
- Patch Update the navigation property messages in users
- Get List hostedContents
- Post Create new navigation property to hostedContents for users
- Delete navigation property hostedContents for users
- Get hostedContents from users
- Patch Update the navigation property hostedContents in users
- Get List replies
- Post Send replies to a message in a channel
- Delete navigation property replies for users
- Get replies from users
- Patch Update the navigation property replies in users
- Get List hostedContents
- Post Create new navigation property to hostedContents for users
- Delete navigation property hostedContents for users
- Get hostedContents from users
- Patch Update the navigation property hostedContents in users
- Get List sharedWithChannelTeamInfo
- Post Create new navigation property to sharedWithTeams for users
- Delete navigation property sharedWithTeams for users
- Get sharedWithTeams from users
- Patch Update the navigation property sharedWithTeams in users
- Get List allowedMembers
- Get allowedMembers from users
- Get List tabs in channel
- Post Create new navigation property to tabs for users
- Delete navigation property tabs for users
- Get tabs from users
- Patch Update the navigation property tabs in users
- Get teamsApp from users
- Delete navigation property schedule for users
- Get schedule
- Put Update the navigation property schedule in users
- Get List offerShiftRequest
- Post Create new navigation property to offerShiftRequests for users
- Delete navigation property offerShiftRequests for users
- Get offerShiftRequests from users
- Patch Update the navigation property offerShiftRequests in users
- Get List openShiftChangeRequests
- Post Create openShiftChangeRequest
- Delete navigation property openShiftChangeRequests for users
- Get openShiftChangeRequests from users
- Patch Update the navigation property openShiftChangeRequests in users
- Get List openShifts
- Post Create new navigation property to openShifts for users
- Delete navigation property openShifts for users
- Get openShifts from users
- Patch Update the navigation property openShifts in users
- Get List scheduleGroups
- Post Create schedulingGroup
- Delete navigation property schedulingGroups for users
- Get schedulingGroups from users
- Patch Update the navigation property schedulingGroups in users
- Get List shifts
- Post Create shift
- Delete navigation property shifts for users
- Get shifts from users
- Patch Update the navigation property shifts in users
- Get List swapShiftsChangeRequest
- Post Create swapShiftsChangeRequest
- Delete navigation property swapShiftsChangeRequests for users
- Get swapShiftsChangeRequests from users
- Patch Update the navigation property swapShiftsChangeRequests in users
- Get List timeOffReasons
- Post Create timeOffReason
- Delete navigation property timeOffReasons for users
- Get timeOffReasons from users
- Patch Update the navigation property timeOffReasons in users
- Get List timeOffRequest
- Post Create new navigation property to timeOffRequests for users
- Delete navigation property timeOffRequests for users
- Get timeOffRequests from users
- Patch Update the navigation property timeOffRequests in users
- Get List timesOff
- Post Create timeOff
- Delete navigation property timesOff for users
- Get timesOff from users
- Patch Update the navigation property timesOff in users
- Get List teamworkTags
- Post Create teamworkTag
- Delete navigation property tags for users
- Get tags from users
- Patch Update the navigation property tags in users
- Get List members in a teamworkTag
- Post Create teamworkTagMember
- Delete navigation property members for users
- Get members from users
- Patch Update the navigation property members in users
- Get template from users

</details>

<details>
<summary><b>Users License Details</b> (5 operations)</summary>

- Get List licenseDetails
- Post Create new navigation property to licenseDetails for users
- Delete navigation property licenseDetails for users
- Get licenseDetails from users
- Patch Update the navigation property licenseDetails in users

</details>

<details>
<summary><b>Users Mail Folder</b> (92 operations)</summary>

- Get List mailFolders
- Post Create MailFolder
- Delete navigation property mailFolders for users
- Get mailFolders from users
- Patch Update the navigation property mailFolders in users
- Get List childFolders
- Post Create child folder
- Delete navigation property childFolders for users
- Get childFolders from users
- Patch Update the navigation property childFolders in users
- Get List rules
- Post Create rule
- Delete navigation property messageRules for users
- Get messageRules from users
- Patch Update the navigation property messageRules in users
- Get List messages
- Post Create message in a mailfolder
- Delete navigation property messages for users
- Get messages from users
- Patch Update the navigation property messages in users
- Get media content for the navigation property messages from users
- Put Update media content for the navigation property messages in users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get List rules
- Post Create rule
- Delete navigation property messageRules for users
- Get messageRules from users
- Patch Update the navigation property messageRules in users
- Get List messages
- Post Create message in a mailfolder
- Delete navigation property messages for users
- Get messages from users
- Patch Update the navigation property messages in users
- Get media content for the navigation property messages from users
- Put Update media content for the navigation property messages in users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users

</details>

<details>
<summary><b>Users Managed App Registration</b> (2 operations)</summary>

- Get managedAppRegistrations from users
- Get managedAppRegistrations from users

</details>

<details>
<summary><b>Users Managed Device</b> (19 operations)</summary>

- Get managedDevices from users
- Post Create new navigation property to managedDevices for users
- Delete navigation property managedDevices for users
- Get managedDevices from users
- Patch Update the navigation property managedDevices in users
- Delete navigation property deviceCategory for users
- Get deviceCategory from users
- Patch Update the navigation property deviceCategory in users
- Get deviceCompliancePolicyStates from users
- Post Create new navigation property to deviceCompliancePolicyStates for users
- Delete navigation property deviceCompliancePolicyStates for users
- Get deviceCompliancePolicyStates from users
- Patch Update the navigation property deviceCompliancePolicyStates in users
- Get deviceConfigurationStates from users
- Post Create new navigation property to deviceConfigurationStates for users
- Delete navigation property deviceConfigurationStates for users
- Get deviceConfigurationStates from users
- Patch Update the navigation property deviceConfigurationStates in users
- Get users from users

</details>

<details>
<summary><b>Users Message</b> (26 operations)</summary>

- Get open extension
- Post Create open extension
- Delete navigation property messages for users
- Get messages from users
- Patch Update the navigation property messages in users
- Get media content for the navigation property messages from users
- Put Update media content for the navigation property messages in users
- Get List attachments
- Post Add attachment
- Delete navigation property attachments for users
- Get attachments from users
- Get extensions from users
- Post Create open extension
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get multiValueExtendedProperties from users
- Post Create new navigation property to multiValueExtendedProperties for users
- Delete navigation property multiValueExtendedProperties for users
- Get multiValueExtendedProperties from users
- Patch Update the navigation property multiValueExtendedProperties in users
- Get singleValueExtendedProperties from users
- Post Create new navigation property to singleValueExtendedProperties for users
- Delete navigation property singleValueExtendedProperties for users
- Get singleValueExtendedProperties from users
- Patch Update the navigation property singleValueExtendedProperties in users

</details>

<details>
<summary><b>Users O Auth 2 Permission Grant</b> (2 operations)</summary>

- Get List oauth2PermissionGrants
- Get oauth2PermissionGrants from users

</details>

<details>
<summary><b>Users Onenote</b> (111 operations)</summary>

- Delete navigation property onenote for users
- Get onenote from users
- Patch Update the navigation property onenote in users
- Get List notebooks
- Post Create notebook
- Delete navigation property notebooks for users
- Get notebooks from users
- Patch Update the navigation property notebooks in users
- Get List sectionGroups
- Post Create sectionGroup
- Delete navigation property sectionGroups for users
- Get sectionGroups from users
- Patch Update the navigation property sectionGroups in users
- Get parentNotebook from users
- Get parentSectionGroup from users
- Get List sectionGroups
- Get sectionGroups from users
- Get List sections
- Post Create section
- Delete navigation property sections for users
- Get sections from users
- Patch Update the navigation property sections in users
- Get pages from users
- Post Create new navigation property to pages for users
- Delete navigation property pages for users
- Get pages from users
- Patch Update the navigation property pages in users
- Get content for the navigation property pages from users
- Put Update content for the navigation property pages in users
- Get parentNotebook from users
- Get parentSection from users
- Get parentNotebook from users
- Get parentSectionGroup from users
- Get List sections
- Post Create section
- Delete navigation property sections for users
- Get sections from users
- Patch Update the navigation property sections in users
- Get pages from users
- Post Create new navigation property to pages for users
- Delete navigation property pages for users
- Get pages from users
- Patch Update the navigation property pages in users
- Get content for the navigation property pages from users
- Put Update content for the navigation property pages in users
- Get parentNotebook from users
- Get parentSection from users
- Get parentNotebook from users
- Get parentSectionGroup from users
- Get operations from users
- Post Create new navigation property to operations for users
- Delete navigation property operations for users
- Get operations from users
- Patch Update the navigation property operations in users
- Get pages from users
- Post Create new navigation property to pages for users
- Delete navigation property pages for users
- Get pages from users
- Patch Update the navigation property pages in users
- Get content for the navigation property pages from users
- Put Update content for the navigation property pages in users
- Get parentNotebook from users
- Get parentSection from users
- Get resources from users
- Post Create new navigation property to resources for users
- Delete navigation property resources for users
- Get resources from users
- Patch Update the navigation property resources in users
- Get content for the navigation property resources from users
- Put Update content for the navigation property resources in users
- Get List sectionGroups
- Post Create new navigation property to sectionGroups for users
- Delete navigation property sectionGroups for users
- Get sectionGroups from users
- Patch Update the navigation property sectionGroups in users
- Get parentNotebook from users
- Get parentSectionGroup from users
- Get List sectionGroups
- Get sectionGroups from users
- Get List sections
- Post Create section
- Delete navigation property sections for users
- Get sections from users
- Patch Update the navigation property sections in users
- Get pages from users
- Post Create new navigation property to pages for users
- Delete navigation property pages for users
- Get pages from users
- Patch Update the navigation property pages in users
- Get content for the navigation property pages from users
- Put Update content for the navigation property pages in users
- Get parentNotebook from users
- Get parentSection from users
- Get parentNotebook from users
- Get parentSectionGroup from users
- Get List sections
- Post Create new navigation property to sections for users
- Delete navigation property sections for users
- Get sections from users
- Patch Update the navigation property sections in users
- Get pages from users
- Post Create new navigation property to pages for users
- Delete navigation property pages for users
- Get pages from users
- Patch Update the navigation property pages in users
- Get content for the navigation property pages from users
- Put Update content for the navigation property pages in users
- Get parentNotebook from users
- Get parentSection from users
- Get parentNotebook from users
- Get parentSectionGroup from users

</details>

<details>
<summary><b>Users Online Meeting</b> (17 operations)</summary>

- Get onlineMeeting
- Post Create onlineMeeting
- Delete navigation property onlineMeetings for users
- Get onlineMeetings from users
- Patch Update the navigation property onlineMeetings in users
- Get List meetingAttendanceReports
- Post Create new navigation property to attendanceReports for users
- Delete navigation property attendanceReports for users
- Get attendanceReports from users
- Patch Update the navigation property attendanceReports in users
- Get List attendanceRecords
- Post Create new navigation property to attendanceRecords for users
- Delete navigation property attendanceRecords for users
- Get attendanceRecords from users
- Patch Update the navigation property attendanceRecords in users
- Get attendeeReport for the navigation property onlineMeetings from users
- Put Update attendeeReport for the navigation property onlineMeetings in users

</details>

<details>
<summary><b>Users Outlook User</b> (6 operations)</summary>

- Get outlook from users
- Get List Outlook categories
- Post Create Outlook category
- Delete navigation property masterCategories for users
- Get masterCategories from users
- Patch Update the navigation property masterCategories in users

</details>

<details>
<summary><b>Users Person</b> (2 operations)</summary>

- Get List people
- Get people from users

</details>

<details>
<summary><b>Users Profile Photo</b> (8 operations)</summary>

- Get photo from users
- Patch Update the navigation property photo in users
- Get media content for the navigation property photo from users
- Put Update media content for the navigation property photo in users
- Get photos from users
- Get photos from users
- Get media content for the navigation property photos from users
- Put Update media content for the navigation property photos in users

</details>

<details>
<summary><b>Users Planner User</b> (67 operations)</summary>

- Delete navigation property planner for users
- Get planner from users
- Patch Update the navigation property planner in users
- Get List plans
- Post Create new navigation property to plans for users
- Delete navigation property plans for users
- Get plans from users
- Patch Update the navigation property plans in users
- Get List buckets
- Post Create new navigation property to buckets for users
- Delete navigation property buckets for users
- Get buckets from users
- Patch Update the navigation property buckets in users
- Get List tasks
- Post Create new navigation property to tasks for users
- Delete navigation property tasks for users
- Get tasks from users
- Patch Update the navigation property tasks in users
- Delete navigation property assignedToTaskBoardFormat for users
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in users
- Delete navigation property bucketTaskBoardFormat for users
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in users
- Delete navigation property details for users
- Get plannerTaskDetails
- Patch Update the navigation property details in users
- Delete navigation property progressTaskBoardFormat for users
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in users
- Delete navigation property details for users
- Get plannerPlanDetails
- Patch Update the navigation property details in users
- Get List tasks
- Post Create new navigation property to tasks for users
- Delete navigation property tasks for users
- Get tasks from users
- Patch Update the navigation property tasks in users
- Delete navigation property assignedToTaskBoardFormat for users
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in users
- Delete navigation property bucketTaskBoardFormat for users
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in users
- Delete navigation property details for users
- Get plannerTaskDetails
- Patch Update the navigation property details in users
- Delete navigation property progressTaskBoardFormat for users
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in users
- Get List tasks
- Post Create new navigation property to tasks for users
- Delete navigation property tasks for users
- Get tasks from users
- Patch Update the navigation property tasks in users
- Delete navigation property assignedToTaskBoardFormat for users
- Get plannerAssignedToTaskBoardTaskFormat
- Patch Update the navigation property assignedToTaskBoardFormat in users
- Delete navigation property bucketTaskBoardFormat for users
- Get plannerBucketTaskBoardTaskFormat
- Patch Update the navigation property bucketTaskBoardFormat in users
- Delete navigation property details for users
- Get plannerTaskDetails
- Patch Update the navigation property details in users
- Delete navigation property progressTaskBoardFormat for users
- Get plannerProgressTaskBoardTaskFormat
- Patch Update the navigation property progressTaskBoardFormat in users

</details>

<details>
<summary><b>Users Presence</b> (3 operations)</summary>

- Delete navigation property presence for users
- Get presence
- Patch Update the navigation property presence in users

</details>

<details>
<summary><b>Users Scoped Role Membership</b> (5 operations)</summary>

- Get scopedRoleMemberOf from users
- Post Create new navigation property to scopedRoleMemberOf for users
- Delete navigation property scopedRoleMemberOf for users
- Get scopedRoleMemberOf from users
- Patch Update the navigation property scopedRoleMemberOf in users

</details>

<details>
<summary><b>Users User Settings</b> (6 operations)</summary>

- Delete navigation property settings for users
- Get settings from users
- Patch Update the navigation property settings in users
- Delete navigation property shiftPreferences for users
- Get shiftPreferences
- Patch Update shiftPreferences

</details>

<details>
<summary><b>Users User Teamwork</b> (14 operations)</summary>

- Delete navigation property teamwork for users
- Get teamwork from users
- Patch Update the navigation property teamwork in users
- Get List associatedTeamInfo
- Post Create new navigation property to associatedTeams for users
- Delete navigation property associatedTeams for users
- Get associatedTeams from users
- Patch Update the navigation property associatedTeams in users
- Get List apps installed for user
- Post Install app for user
- Delete navigation property installedApps for users
- Get installedApps from users
- Patch Update the navigation property installedApps in users
- Get chat between user and teamsApp

</details>

<details>
<summary><b>Users Todo</b> (45 operations)</summary>

- Delete navigation property todo for users
- Get todo from users
- Patch Update the navigation property todo in users
- Get List lists
- Post Create todoTaskList
- Delete navigation property lists for users
- Get lists from users
- Patch Update the navigation property lists in users
- Get extensions from users
- Post Create new navigation property to extensions for users
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List tasks
- Post Create todoTask
- Delete navigation property tasks for users
- Get tasks from users
- Patch Update the navigation property tasks in users
- Get attachmentSessions from users
- Delete navigation property attachmentSessions for users
- Get attachmentSessions from users
- Patch Update the navigation property attachmentSessions in users
- Get content for the navigation property attachmentSessions from users
- Put Update content for the navigation property attachmentSessions in users
- Get List taskFileAttachments
- Post Create taskFileAttachment
- Delete navigation property attachments for users
- Get attachments from users
- Get media content for the navigation property attachments from users
- Put Update media content for the navigation property attachments in users
- Get checklistItems from users
- Post Create new navigation property to checklistItems for users
- Delete navigation property checklistItems for users
- Get checklistItems from users
- Patch Update the navigation property checklistItems in users
- Get extensions from users
- Post Create new navigation property to extensions for users
- Delete navigation property extensions for users
- Get extensions from users
- Patch Update the navigation property extensions in users
- Get List linkedResources
- Post Create linkedResource
- Delete navigation property linkedResources for users
- Get linkedResources from users
- Patch Update the navigation property linkedResources in users

</details>

<details>
<summary><b>Default</b> (1481 operations)</summary>

- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource
- Get the number of the resource

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from microsoft-graph docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official microsoft-graph OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **microsoft-graph** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the microsoft-graph API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
