import type { INodeProperties } from 'n8n-workflow';

export const roleManagementRbacApplicationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					]
				}
			},
			"options": [
				{
					"name": "Role Management Delete Directory",
					"value": "Role Management Delete Directory",
					"action": "Delete navigation property directory for roleManagement",
					"description": "Delete navigation property directory for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory"
						}
					}
				},
				{
					"name": "Role Management Get Directory",
					"value": "Role Management Get Directory",
					"action": "Get directory from roleManagement",
					"description": "Get directory from roleManagement",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory"
						}
					}
				},
				{
					"name": "Role Management Update Directory",
					"value": "Role Management Update Directory",
					"action": "Update the navigation property directory in roleManagement",
					"description": "Update the navigation property directory in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory"
						}
					}
				},
				{
					"name": "Role Management Directory List Role Assignment Schedule Instances",
					"value": "Role Management Directory List Role Assignment Schedule Instances",
					"action": "List roleAssignmentScheduleInstances",
					"description": "Get the instances of active role assignments in your tenant. The active assignments include those made through assignments and activation requests, and directly through the role assignments API.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleInstances"
						}
					}
				},
				{
					"name": "Role Management Directory Create Role Assignment Schedule Instances",
					"value": "Role Management Directory Create Role Assignment Schedule Instances",
					"action": "Create new navigation property to roleAssignmentScheduleInstances for roleManagement",
					"description": "Create new navigation property to roleAssignmentScheduleInstances for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleAssignmentScheduleInstances"
						}
					}
				},
				{
					"name": "Role Management Directory Delete Role Assignment Schedule Instances",
					"value": "Role Management Directory Delete Role Assignment Schedule Instances",
					"action": "Delete navigation property roleAssignmentScheduleInstances for roleManagement",
					"description": "Delete navigation property roleAssignmentScheduleInstances for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleAssignmentScheduleInstances/{{$parameter[\"unifiedRoleAssignmentScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Get Role Assignment Schedule Instances",
					"value": "Role Management Directory Get Role Assignment Schedule Instances",
					"action": "Get roleAssignmentScheduleInstances from roleManagement",
					"description": "Instances for active role assignments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleInstances/{{$parameter[\"unifiedRoleAssignmentScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Update Role Assignment Schedule Instances",
					"value": "Role Management Directory Update Role Assignment Schedule Instances",
					"action": "Update the navigation property roleAssignmentScheduleInstances in roleManagement",
					"description": "Update the navigation property roleAssignmentScheduleInstances in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleAssignmentScheduleInstances/{{$parameter[\"unifiedRoleAssignmentScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignment Schedule Instances Get Activated Using",
					"value": "Role Management Directory Role Assignment Schedule Instances Get Activated Using",
					"action": "Get activatedUsing from roleManagement",
					"description": "If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it is null. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleInstances/{{$parameter[\"unifiedRoleAssignmentScheduleInstance-id\"]}}/activatedUsing"
						}
					}
				},
				{
					"name": "Role Management Directory List Role Assignment Schedule Requests",
					"value": "Role Management Directory List Role Assignment Schedule Requests",
					"action": "List roleAssignmentScheduleRequests",
					"description": "Retrieve the requests for active role assignments to principals. The active assignments include those made through assignments and activation requests, and directly through the role assignments API. The role assignments can be permanently active with or without an expiry date, or temporarily active after user activation of eligible assignments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests"
						}
					}
				},
				{
					"name": "Role Management Directory Create Role Assignment Schedule Requests",
					"value": "Role Management Directory Create Role Assignment Schedule Requests",
					"action": "Create roleAssignmentScheduleRequests",
					"description": "In PIM, carry out the following operations through the unifiedRoleAssignmentScheduleRequest object:\n+ Request active and persistent role assignments for a principal, with or without expiry dates.\n+ Activate, deactivate, extend, or renew an eligible role assignment for a principal. To call this API to update, renew, and extend assignments for yourself, you must have multi-factor authentication (MFA) enforced, and running the query in a session in which they were challenged for MFA. See Enable per-user Azure AD Multi-Factor Authentication to secure sign-in events.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests"
						}
					}
				},
				{
					"name": "Role Management Directory Delete Role Assignment Schedule Requests",
					"value": "Role Management Directory Delete Role Assignment Schedule Requests",
					"action": "Delete navigation property roleAssignmentScheduleRequests for roleManagement",
					"description": "Delete navigation property roleAssignmentScheduleRequests for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Get Role Assignment Schedule Requests",
					"value": "Role Management Directory Get Role Assignment Schedule Requests",
					"action": "Get roleAssignmentScheduleRequests from roleManagement",
					"description": "Requests for active role assignments to principals through PIM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Update Role Assignment Schedule Requests",
					"value": "Role Management Directory Update Role Assignment Schedule Requests",
					"action": "Update the navigation property roleAssignmentScheduleRequests in roleManagement",
					"description": "Update the navigation property roleAssignmentScheduleRequests in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignment Schedule Requests Get Activated Using",
					"value": "Role Management Directory Role Assignment Schedule Requests Get Activated Using",
					"action": "Get activatedUsing from roleManagement",
					"description": "If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it's null. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/activatedUsing"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignment Schedule Requests Get App Scope",
					"value": "Role Management Directory Role Assignment Schedule Requests Get App Scope",
					"action": "Get appScope from roleManagement",
					"description": "Read-only property with details of the app-specific scope when the assignment is scoped to an app. Nullable. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignment Schedule Requests Get Directory Scope",
					"value": "Role Management Directory Role Assignment Schedule Requests Get Directory Scope",
					"action": "Get directoryScope from roleManagement",
					"description": "The directory object that is the scope of the assignment. Read-only. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/directoryScope"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignment Schedule Requests Get Principal",
					"value": "Role Management Directory Role Assignment Schedule Requests Get Principal",
					"action": "Get principal from roleManagement",
					"description": "The principal that's getting a role assignment through the request. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/principal"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignment Schedule Requests Get Role Definition",
					"value": "Role Management Directory Role Assignment Schedule Requests Get Role Definition",
					"action": "Get roleDefinition from roleManagement",
					"description": "Detailed information for the unifiedRoleDefinition object that is referenced through the roleDefinitionId property. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/roleDefinition"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignment Schedule Requests Get Target Schedule",
					"value": "Role Management Directory Role Assignment Schedule Requests Get Target Schedule",
					"action": "Get targetSchedule from roleManagement",
					"description": "The schedule for an eligible role assignment that is referenced through the targetScheduleId property. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/targetSchedule"
						}
					}
				},
				{
					"name": "Role Management Directory List Role Assignment Schedules",
					"value": "Role Management Directory List Role Assignment Schedules",
					"action": "List roleAssignmentSchedules",
					"description": "Get the schedules for active role assignment operations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentSchedules"
						}
					}
				},
				{
					"name": "Role Management Directory Create Role Assignment Schedules",
					"value": "Role Management Directory Create Role Assignment Schedules",
					"action": "Create new navigation property to roleAssignmentSchedules for roleManagement",
					"description": "Create new navigation property to roleAssignmentSchedules for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleAssignmentSchedules"
						}
					}
				},
				{
					"name": "Role Management Directory Delete Role Assignment Schedules",
					"value": "Role Management Directory Delete Role Assignment Schedules",
					"action": "Delete navigation property roleAssignmentSchedules for roleManagement",
					"description": "Delete navigation property roleAssignmentSchedules for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleAssignmentSchedules/{{$parameter[\"unifiedRoleAssignmentSchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Get Role Assignment Schedules",
					"value": "Role Management Directory Get Role Assignment Schedules",
					"action": "Get roleAssignmentSchedules from roleManagement",
					"description": "Schedules for active role assignment operations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentSchedules/{{$parameter[\"unifiedRoleAssignmentSchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Update Role Assignment Schedules",
					"value": "Role Management Directory Update Role Assignment Schedules",
					"action": "Update the navigation property roleAssignmentSchedules in roleManagement",
					"description": "Update the navigation property roleAssignmentSchedules in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleAssignmentSchedules/{{$parameter[\"unifiedRoleAssignmentSchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignment Schedules Get Activated Using",
					"value": "Role Management Directory Role Assignment Schedules Get Activated Using",
					"action": "Get activatedUsing from roleManagement",
					"description": "If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it is null. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignmentSchedules/{{$parameter[\"unifiedRoleAssignmentSchedule-id\"]}}/activatedUsing"
						}
					}
				},
				{
					"name": "Role Management Directory List Role Assignments",
					"value": "Role Management Directory List Role Assignments",
					"action": "List unifiedRoleAssignments",
					"description": "Get a list of unifiedRoleAssignment objects for the RBAC provider. The following RBAC providers are currently supported:\n- directory (Azure AD)\n- entitlement management (Azure AD)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignments"
						}
					}
				},
				{
					"name": "Role Management Directory Create Role Assignments",
					"value": "Role Management Directory Create Role Assignments",
					"action": "Create unifiedRoleAssignment",
					"description": "Create a new unifiedRoleAssignment object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleAssignments"
						}
					}
				},
				{
					"name": "Role Management Directory Delete Role Assignments",
					"value": "Role Management Directory Delete Role Assignments",
					"action": "Delete navigation property roleAssignments for roleManagement",
					"description": "Delete navigation property roleAssignments for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Get Role Assignments",
					"value": "Role Management Directory Get Role Assignments",
					"action": "Get roleAssignments from roleManagement",
					"description": "Resource to grant access to users or groups.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Update Role Assignments",
					"value": "Role Management Directory Update Role Assignments",
					"action": "Update the navigation property roleAssignments in roleManagement",
					"description": "Update the navigation property roleAssignments in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignments Delete App Scope",
					"value": "Role Management Directory Role Assignments Delete App Scope",
					"action": "Delete navigation property appScope for roleManagement",
					"description": "Delete navigation property appScope for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignments Get App Scope",
					"value": "Role Management Directory Role Assignments Get App Scope",
					"action": "Get appScope from roleManagement",
					"description": "Read-only property with details of the app specific scope when the assignment scope is app specific. Containment entity. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignments Update App Scope",
					"value": "Role Management Directory Role Assignments Update App Scope",
					"action": "Update the navigation property appScope in roleManagement",
					"description": "Update the navigation property appScope in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignments Get Directory Scope",
					"value": "Role Management Directory Role Assignments Get Directory Scope",
					"action": "Get directoryScope from roleManagement",
					"description": "The directory object that is the scope of the assignment. Read-only. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/directoryScope"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignments Get Principal",
					"value": "Role Management Directory Role Assignments Get Principal",
					"action": "Get principal from roleManagement",
					"description": "Referencing the assigned principal. Read-only. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/principal"
						}
					}
				},
				{
					"name": "Role Management Directory Role Assignments Get Role Definition",
					"value": "Role Management Directory Role Assignments Get Role Definition",
					"action": "Get roleDefinition from roleManagement",
					"description": "The roleDefinition the assignment is for.  Supports $expand. roleDefinition.Id will be auto expanded.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/roleDefinition"
						}
					}
				},
				{
					"name": "Role Management Directory List Role Definitions",
					"value": "Role Management Directory List Role Definitions",
					"action": "List roleDefinitions",
					"description": "Get a list of unifiedRoleDefinition objects for the provider. The following RBAC providers are currently supported:\n- directory (Azure AD)\n- entitlement management (Azure AD)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleDefinitions"
						}
					}
				},
				{
					"name": "Role Management Directory Create Role Definitions",
					"value": "Role Management Directory Create Role Definitions",
					"action": "Create roleDefinitions",
					"description": "Create a new custom unifiedRoleDefinition object. This feature requires an Azure AD Premium P1 or P2 license.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleDefinitions"
						}
					}
				},
				{
					"name": "Role Management Directory Delete Role Definitions",
					"value": "Role Management Directory Delete Role Definitions",
					"action": "Delete navigation property roleDefinitions for roleManagement",
					"description": "Delete navigation property roleDefinitions for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Get Role Definitions",
					"value": "Role Management Directory Get Role Definitions",
					"action": "Get roleDefinitions from roleManagement",
					"description": "Resource representing the roles allowed by RBAC providers and the permissions assigned to the roles.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Update Role Definitions",
					"value": "Role Management Directory Update Role Definitions",
					"action": "Update the navigation property roleDefinitions in roleManagement",
					"description": "Update the navigation property roleDefinitions in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Role Definitions List Inherits Permissions From",
					"value": "Role Management Directory Role Definitions List Inherits Permissions From",
					"action": "Get inheritsPermissionsFrom from roleManagement",
					"description": "Read-only collection of role definitions that the given role definition inherits from. Only Azure AD built-in roles (isBuiltIn is true) support this attribute. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom"
						}
					}
				},
				{
					"name": "Role Management Directory Role Definitions Create Inherits Permissions From",
					"value": "Role Management Directory Role Definitions Create Inherits Permissions From",
					"action": "Create new navigation property to inheritsPermissionsFrom for roleManagement",
					"description": "Create new navigation property to inheritsPermissionsFrom for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom"
						}
					}
				},
				{
					"name": "Role Management Directory Role Definitions Delete Inherits Permissions From",
					"value": "Role Management Directory Role Definitions Delete Inherits Permissions From",
					"action": "Delete navigation property inheritsPermissionsFrom for roleManagement",
					"description": "Delete navigation property inheritsPermissionsFrom for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom/{{$parameter[\"unifiedRoleDefinition-id1\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Role Definitions Get Inherits Permissions From",
					"value": "Role Management Directory Role Definitions Get Inherits Permissions From",
					"action": "Get inheritsPermissionsFrom from roleManagement",
					"description": "Read-only collection of role definitions that the given role definition inherits from. Only Azure AD built-in roles (isBuiltIn is true) support this attribute. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom/{{$parameter[\"unifiedRoleDefinition-id1\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Role Definitions Update Inherits Permissions From",
					"value": "Role Management Directory Role Definitions Update Inherits Permissions From",
					"action": "Update the navigation property inheritsPermissionsFrom in roleManagement",
					"description": "Update the navigation property inheritsPermissionsFrom in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom/{{$parameter[\"unifiedRoleDefinition-id1\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory List Role Eligibility Schedule Instances",
					"value": "Role Management Directory List Role Eligibility Schedule Instances",
					"action": "List roleEligibilityScheduleInstances",
					"description": "Get the instances of role eligibilities.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleInstances"
						}
					}
				},
				{
					"name": "Role Management Directory Create Role Eligibility Schedule Instances",
					"value": "Role Management Directory Create Role Eligibility Schedule Instances",
					"action": "Create new navigation property to roleEligibilityScheduleInstances for roleManagement",
					"description": "Create new navigation property to roleEligibilityScheduleInstances for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleEligibilityScheduleInstances"
						}
					}
				},
				{
					"name": "Role Management Directory Delete Role Eligibility Schedule Instances",
					"value": "Role Management Directory Delete Role Eligibility Schedule Instances",
					"action": "Delete navigation property roleEligibilityScheduleInstances for roleManagement",
					"description": "Delete navigation property roleEligibilityScheduleInstances for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleEligibilityScheduleInstances/{{$parameter[\"unifiedRoleEligibilityScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Get Role Eligibility Schedule Instances",
					"value": "Role Management Directory Get Role Eligibility Schedule Instances",
					"action": "Get roleEligibilityScheduleInstances from roleManagement",
					"description": "Instances for role eligibility requests.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleInstances/{{$parameter[\"unifiedRoleEligibilityScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Update Role Eligibility Schedule Instances",
					"value": "Role Management Directory Update Role Eligibility Schedule Instances",
					"action": "Update the navigation property roleEligibilityScheduleInstances in roleManagement",
					"description": "Update the navigation property roleEligibilityScheduleInstances in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleEligibilityScheduleInstances/{{$parameter[\"unifiedRoleEligibilityScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory List Role Eligibility Schedule Requests",
					"value": "Role Management Directory List Role Eligibility Schedule Requests",
					"action": "List roleEligibilityScheduleRequests",
					"description": "In PIM, retrieve the requests for role eligibilities for principals made through the unifiedRoleEligibilityScheduleRequest object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests"
						}
					}
				},
				{
					"name": "Role Management Directory Create Role Eligibility Schedule Requests",
					"value": "Role Management Directory Create Role Eligibility Schedule Requests",
					"action": "Create roleEligibilityScheduleRequest",
					"description": "In PIM, request for a role eligibility for a principal through the unifiedRoleEligibilityScheduleRequest object. This operation allows both admins and eligible users to add, revoke, or extend eligible assignments.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests"
						}
					}
				},
				{
					"name": "Role Management Directory Delete Role Eligibility Schedule Requests",
					"value": "Role Management Directory Delete Role Eligibility Schedule Requests",
					"action": "Delete navigation property roleEligibilityScheduleRequests for roleManagement",
					"description": "Delete navigation property roleEligibilityScheduleRequests for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Get Role Eligibility Schedule Requests",
					"value": "Role Management Directory Get Role Eligibility Schedule Requests",
					"action": "Get roleEligibilityScheduleRequests from roleManagement",
					"description": "Requests for role eligibilities for principals through PIM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Update Role Eligibility Schedule Requests",
					"value": "Role Management Directory Update Role Eligibility Schedule Requests",
					"action": "Update the navigation property roleEligibilityScheduleRequests in roleManagement",
					"description": "Update the navigation property roleEligibilityScheduleRequests in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Role Eligibility Schedule Requests Get App Scope",
					"value": "Role Management Directory Role Eligibility Schedule Requests Get App Scope",
					"action": "Get appScope from roleManagement",
					"description": "Read-only property with details of the app-specific scope when the role eligibility is scoped to an app. Nullable. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Directory Role Eligibility Schedule Requests Get Directory Scope",
					"value": "Role Management Directory Role Eligibility Schedule Requests Get Directory Scope",
					"action": "Get directoryScope from roleManagement",
					"description": "The directory object that is the scope of the role eligibility. Read-only. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/directoryScope"
						}
					}
				},
				{
					"name": "Role Management Directory Role Eligibility Schedule Requests Get Principal",
					"value": "Role Management Directory Role Eligibility Schedule Requests Get Principal",
					"action": "Get principal from roleManagement",
					"description": "The principal that's getting a role eligibility through the request. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/principal"
						}
					}
				},
				{
					"name": "Role Management Directory Role Eligibility Schedule Requests Get Role Definition",
					"value": "Role Management Directory Role Eligibility Schedule Requests Get Role Definition",
					"action": "Get roleDefinition from roleManagement",
					"description": "Detailed information for the unifiedRoleDefinition object that is referenced through the roleDefinitionId property. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/roleDefinition"
						}
					}
				},
				{
					"name": "Role Management Directory Role Eligibility Schedule Requests Get Target Schedule",
					"value": "Role Management Directory Role Eligibility Schedule Requests Get Target Schedule",
					"action": "Get targetSchedule from roleManagement",
					"description": "The schedule for a role eligibility that is referenced through the targetScheduleId property. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/targetSchedule"
						}
					}
				},
				{
					"name": "Role Management Directory List Role Eligibility Schedules",
					"value": "Role Management Directory List Role Eligibility Schedules",
					"action": "List roleEligibilitySchedules",
					"description": "Get the unifiedRoleEligibilitySchedule resources from the roleEligibilitySchedules navigation property.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilitySchedules"
						}
					}
				},
				{
					"name": "Role Management Directory Create Role Eligibility Schedules",
					"value": "Role Management Directory Create Role Eligibility Schedules",
					"action": "Create new navigation property to roleEligibilitySchedules for roleManagement",
					"description": "Create new navigation property to roleEligibilitySchedules for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleEligibilitySchedules"
						}
					}
				},
				{
					"name": "Role Management Directory Delete Role Eligibility Schedules",
					"value": "Role Management Directory Delete Role Eligibility Schedules",
					"action": "Delete navigation property roleEligibilitySchedules for roleManagement",
					"description": "Delete navigation property roleEligibilitySchedules for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/directory/roleEligibilitySchedules/{{$parameter[\"unifiedRoleEligibilitySchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Get Role Eligibility Schedules",
					"value": "Role Management Directory Get Role Eligibility Schedules",
					"action": "Get roleEligibilitySchedules from roleManagement",
					"description": "Schedules for role eligibility operations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/directory/roleEligibilitySchedules/{{$parameter[\"unifiedRoleEligibilitySchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Directory Update Role Eligibility Schedules",
					"value": "Role Management Directory Update Role Eligibility Schedules",
					"action": "Update the navigation property roleEligibilitySchedules in roleManagement",
					"description": "Update the navigation property roleEligibilitySchedules in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/directory/roleEligibilitySchedules/{{$parameter[\"unifiedRoleEligibilitySchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Delete Entitlement Management",
					"value": "Role Management Delete Entitlement Management",
					"action": "Delete navigation property entitlementManagement for roleManagement",
					"description": "Delete navigation property entitlementManagement for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement"
						}
					}
				},
				{
					"name": "Role Management Get Entitlement Management",
					"value": "Role Management Get Entitlement Management",
					"action": "Get entitlementManagement from roleManagement",
					"description": "Container for roles and assignments for entitlement management resources.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement"
						}
					}
				},
				{
					"name": "Role Management Update Entitlement Management",
					"value": "Role Management Update Entitlement Management",
					"action": "Update the navigation property entitlementManagement in roleManagement",
					"description": "Update the navigation property entitlementManagement in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management List Role Assignment Schedule Instances",
					"value": "Role Management Entitlement Management List Role Assignment Schedule Instances",
					"action": "List roleAssignmentScheduleInstances",
					"description": "Get the instances of active role assignments in your tenant. The active assignments include those made through assignments and activation requests, and directly through the role assignments API.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleInstances"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Create Role Assignment Schedule Instances",
					"value": "Role Management Entitlement Management Create Role Assignment Schedule Instances",
					"action": "Create new navigation property to roleAssignmentScheduleInstances for roleManagement",
					"description": "Create new navigation property to roleAssignmentScheduleInstances for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleInstances"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Delete Role Assignment Schedule Instances",
					"value": "Role Management Entitlement Management Delete Role Assignment Schedule Instances",
					"action": "Delete navigation property roleAssignmentScheduleInstances for roleManagement",
					"description": "Delete navigation property roleAssignmentScheduleInstances for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{{$parameter[\"unifiedRoleAssignmentScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Get Role Assignment Schedule Instances",
					"value": "Role Management Entitlement Management Get Role Assignment Schedule Instances",
					"action": "Get roleAssignmentScheduleInstances from roleManagement",
					"description": "Instances for active role assignments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{{$parameter[\"unifiedRoleAssignmentScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Update Role Assignment Schedule Instances",
					"value": "Role Management Entitlement Management Update Role Assignment Schedule Instances",
					"action": "Update the navigation property roleAssignmentScheduleInstances in roleManagement",
					"description": "Update the navigation property roleAssignmentScheduleInstances in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{{$parameter[\"unifiedRoleAssignmentScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedule Instances Get Activated Using",
					"value": "Role Management Entitlement Management Role Assignment Schedule Instances Get Activated Using",
					"action": "Get activatedUsing from roleManagement",
					"description": "If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it is null. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{{$parameter[\"unifiedRoleAssignmentScheduleInstance-id\"]}}/activatedUsing"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management List Role Assignment Schedule Requests",
					"value": "Role Management Entitlement Management List Role Assignment Schedule Requests",
					"action": "List roleAssignmentScheduleRequests",
					"description": "Retrieve the requests for active role assignments to principals. The active assignments include those made through assignments and activation requests, and directly through the role assignments API. The role assignments can be permanently active with or without an expiry date, or temporarily active after user activation of eligible assignments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Create Role Assignment Schedule Requests",
					"value": "Role Management Entitlement Management Create Role Assignment Schedule Requests",
					"action": "Create roleAssignmentScheduleRequests",
					"description": "In PIM, carry out the following operations through the unifiedRoleAssignmentScheduleRequest object:\n+ Request active and persistent role assignments for a principal, with or without expiry dates.\n+ Activate, deactivate, extend, or renew an eligible role assignment for a principal. To call this API to update, renew, and extend assignments for yourself, you must have multi-factor authentication (MFA) enforced, and running the query in a session in which they were challenged for MFA. See Enable per-user Azure AD Multi-Factor Authentication to secure sign-in events.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Delete Role Assignment Schedule Requests",
					"value": "Role Management Entitlement Management Delete Role Assignment Schedule Requests",
					"action": "Delete navigation property roleAssignmentScheduleRequests for roleManagement",
					"description": "Delete navigation property roleAssignmentScheduleRequests for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Get Role Assignment Schedule Requests",
					"value": "Role Management Entitlement Management Get Role Assignment Schedule Requests",
					"action": "Get roleAssignmentScheduleRequests from roleManagement",
					"description": "Requests for active role assignments to principals through PIM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Update Role Assignment Schedule Requests",
					"value": "Role Management Entitlement Management Update Role Assignment Schedule Requests",
					"action": "Update the navigation property roleAssignmentScheduleRequests in roleManagement",
					"description": "Update the navigation property roleAssignmentScheduleRequests in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedule Requests Get Activated Using",
					"value": "Role Management Entitlement Management Role Assignment Schedule Requests Get Activated Using",
					"action": "Get activatedUsing from roleManagement",
					"description": "If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it's null. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/activatedUsing"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedule Requests Get App Scope",
					"value": "Role Management Entitlement Management Role Assignment Schedule Requests Get App Scope",
					"action": "Get appScope from roleManagement",
					"description": "Read-only property with details of the app-specific scope when the assignment is scoped to an app. Nullable. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedule Requests Get Directory Scope",
					"value": "Role Management Entitlement Management Role Assignment Schedule Requests Get Directory Scope",
					"action": "Get directoryScope from roleManagement",
					"description": "The directory object that is the scope of the assignment. Read-only. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/directoryScope"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedule Requests Get Principal",
					"value": "Role Management Entitlement Management Role Assignment Schedule Requests Get Principal",
					"action": "Get principal from roleManagement",
					"description": "The principal that's getting a role assignment through the request. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/principal"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedule Requests Get Role Definition",
					"value": "Role Management Entitlement Management Role Assignment Schedule Requests Get Role Definition",
					"action": "Get roleDefinition from roleManagement",
					"description": "Detailed information for the unifiedRoleDefinition object that is referenced through the roleDefinitionId property. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/roleDefinition"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedule Requests Get Target Schedule",
					"value": "Role Management Entitlement Management Role Assignment Schedule Requests Get Target Schedule",
					"action": "Get targetSchedule from roleManagement",
					"description": "The schedule for an eligible role assignment that is referenced through the targetScheduleId property. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/targetSchedule"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management List Role Assignment Schedules",
					"value": "Role Management Entitlement Management List Role Assignment Schedules",
					"action": "List roleAssignmentSchedules",
					"description": "Get the schedules for active role assignment operations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentSchedules"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Create Role Assignment Schedules",
					"value": "Role Management Entitlement Management Create Role Assignment Schedules",
					"action": "Create new navigation property to roleAssignmentSchedules for roleManagement",
					"description": "Create new navigation property to roleAssignmentSchedules for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentSchedules"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Delete Role Assignment Schedules",
					"value": "Role Management Entitlement Management Delete Role Assignment Schedules",
					"action": "Delete navigation property roleAssignmentSchedules for roleManagement",
					"description": "Delete navigation property roleAssignmentSchedules for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentSchedules/{{$parameter[\"unifiedRoleAssignmentSchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Get Role Assignment Schedules",
					"value": "Role Management Entitlement Management Get Role Assignment Schedules",
					"action": "Get roleAssignmentSchedules from roleManagement",
					"description": "Schedules for active role assignment operations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentSchedules/{{$parameter[\"unifiedRoleAssignmentSchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Update Role Assignment Schedules",
					"value": "Role Management Entitlement Management Update Role Assignment Schedules",
					"action": "Update the navigation property roleAssignmentSchedules in roleManagement",
					"description": "Update the navigation property roleAssignmentSchedules in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentSchedules/{{$parameter[\"unifiedRoleAssignmentSchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedules Get Activated Using",
					"value": "Role Management Entitlement Management Role Assignment Schedules Get Activated Using",
					"action": "Get activatedUsing from roleManagement",
					"description": "If the request is from an eligible administrator to activate a role, this parameter will show the related eligible assignment for that activation. Otherwise, it is null. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentSchedules/{{$parameter[\"unifiedRoleAssignmentSchedule-id\"]}}/activatedUsing"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management List Role Assignments",
					"value": "Role Management Entitlement Management List Role Assignments",
					"action": "List unifiedRoleAssignments",
					"description": "Get a list of unifiedRoleAssignment objects for the RBAC provider. The following RBAC providers are currently supported:\n- directory (Azure AD)\n- entitlement management (Azure AD)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignments"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Create Role Assignments",
					"value": "Role Management Entitlement Management Create Role Assignments",
					"action": "Create unifiedRoleAssignment",
					"description": "Create a new unifiedRoleAssignment object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleAssignments"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Delete Role Assignments",
					"value": "Role Management Entitlement Management Delete Role Assignments",
					"action": "Delete navigation property roleAssignments for roleManagement",
					"description": "Delete navigation property roleAssignments for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Get Role Assignments",
					"value": "Role Management Entitlement Management Get Role Assignments",
					"action": "Get roleAssignments from roleManagement",
					"description": "Resource to grant access to users or groups.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Update Role Assignments",
					"value": "Role Management Entitlement Management Update Role Assignments",
					"action": "Update the navigation property roleAssignments in roleManagement",
					"description": "Update the navigation property roleAssignments in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignments Delete App Scope",
					"value": "Role Management Entitlement Management Role Assignments Delete App Scope",
					"action": "Delete navigation property appScope for roleManagement",
					"description": "Delete navigation property appScope for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignments Get App Scope",
					"value": "Role Management Entitlement Management Role Assignments Get App Scope",
					"action": "Get appScope from roleManagement",
					"description": "Read-only property with details of the app specific scope when the assignment scope is app specific. Containment entity. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignments Update App Scope",
					"value": "Role Management Entitlement Management Role Assignments Update App Scope",
					"action": "Update the navigation property appScope in roleManagement",
					"description": "Update the navigation property appScope in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignments Get Directory Scope",
					"value": "Role Management Entitlement Management Role Assignments Get Directory Scope",
					"action": "Get directoryScope from roleManagement",
					"description": "The directory object that is the scope of the assignment. Read-only. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/directoryScope"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignments Get Principal",
					"value": "Role Management Entitlement Management Role Assignments Get Principal",
					"action": "Get principal from roleManagement",
					"description": "Referencing the assigned principal. Read-only. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/principal"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignments Get Role Definition",
					"value": "Role Management Entitlement Management Role Assignments Get Role Definition",
					"action": "Get roleDefinition from roleManagement",
					"description": "The roleDefinition the assignment is for.  Supports $expand. roleDefinition.Id will be auto expanded.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleAssignments/{{$parameter[\"unifiedRoleAssignment-id\"]}}/roleDefinition"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management List Role Definitions",
					"value": "Role Management Entitlement Management List Role Definitions",
					"action": "List roleDefinitions",
					"description": "Get a list of unifiedRoleDefinition objects for the provider. The following RBAC providers are currently supported:\n- directory (Azure AD)\n- entitlement management (Azure AD)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Create Role Definitions",
					"value": "Role Management Entitlement Management Create Role Definitions",
					"action": "Create roleDefinitions",
					"description": "Create a new custom unifiedRoleDefinition object. This feature requires an Azure AD Premium P1 or P2 license.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Delete Role Definitions",
					"value": "Role Management Entitlement Management Delete Role Definitions",
					"action": "Delete navigation property roleDefinitions for roleManagement",
					"description": "Delete navigation property roleDefinitions for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Get Role Definitions",
					"value": "Role Management Entitlement Management Get Role Definitions",
					"action": "Get roleDefinitions from roleManagement",
					"description": "Resource representing the roles allowed by RBAC providers and the permissions assigned to the roles.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Update Role Definitions",
					"value": "Role Management Entitlement Management Update Role Definitions",
					"action": "Update the navigation property roleDefinitions in roleManagement",
					"description": "Update the navigation property roleDefinitions in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Definitions List Inherits Permissions From",
					"value": "Role Management Entitlement Management Role Definitions List Inherits Permissions From",
					"action": "Get inheritsPermissionsFrom from roleManagement",
					"description": "Read-only collection of role definitions that the given role definition inherits from. Only Azure AD built-in roles (isBuiltIn is true) support this attribute. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Definitions Create Inherits Permissions From",
					"value": "Role Management Entitlement Management Role Definitions Create Inherits Permissions From",
					"action": "Create new navigation property to inheritsPermissionsFrom for roleManagement",
					"description": "Create new navigation property to inheritsPermissionsFrom for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Definitions Delete Inherits Permissions From",
					"value": "Role Management Entitlement Management Role Definitions Delete Inherits Permissions From",
					"action": "Delete navigation property inheritsPermissionsFrom for roleManagement",
					"description": "Delete navigation property inheritsPermissionsFrom for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom/{{$parameter[\"unifiedRoleDefinition-id1\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Definitions Get Inherits Permissions From",
					"value": "Role Management Entitlement Management Role Definitions Get Inherits Permissions From",
					"action": "Get inheritsPermissionsFrom from roleManagement",
					"description": "Read-only collection of role definitions that the given role definition inherits from. Only Azure AD built-in roles (isBuiltIn is true) support this attribute. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom/{{$parameter[\"unifiedRoleDefinition-id1\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Definitions Update Inherits Permissions From",
					"value": "Role Management Entitlement Management Role Definitions Update Inherits Permissions From",
					"action": "Update the navigation property inheritsPermissionsFrom in roleManagement",
					"description": "Update the navigation property inheritsPermissionsFrom in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleDefinitions/{{$parameter[\"unifiedRoleDefinition-id\"]}}/inheritsPermissionsFrom/{{$parameter[\"unifiedRoleDefinition-id1\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management List Role Eligibility Schedule Instances",
					"value": "Role Management Entitlement Management List Role Eligibility Schedule Instances",
					"action": "List roleEligibilityScheduleInstances",
					"description": "Get the instances of role eligibilities.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleInstances"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Create Role Eligibility Schedule Instances",
					"value": "Role Management Entitlement Management Create Role Eligibility Schedule Instances",
					"action": "Create new navigation property to roleEligibilityScheduleInstances for roleManagement",
					"description": "Create new navigation property to roleEligibilityScheduleInstances for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleInstances"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Delete Role Eligibility Schedule Instances",
					"value": "Role Management Entitlement Management Delete Role Eligibility Schedule Instances",
					"action": "Delete navigation property roleEligibilityScheduleInstances for roleManagement",
					"description": "Delete navigation property roleEligibilityScheduleInstances for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{{$parameter[\"unifiedRoleEligibilityScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Get Role Eligibility Schedule Instances",
					"value": "Role Management Entitlement Management Get Role Eligibility Schedule Instances",
					"action": "Get roleEligibilityScheduleInstances from roleManagement",
					"description": "Instances for role eligibility requests.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{{$parameter[\"unifiedRoleEligibilityScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Update Role Eligibility Schedule Instances",
					"value": "Role Management Entitlement Management Update Role Eligibility Schedule Instances",
					"action": "Update the navigation property roleEligibilityScheduleInstances in roleManagement",
					"description": "Update the navigation property roleEligibilityScheduleInstances in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{{$parameter[\"unifiedRoleEligibilityScheduleInstance-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management List Role Eligibility Schedule Requests",
					"value": "Role Management Entitlement Management List Role Eligibility Schedule Requests",
					"action": "List roleEligibilityScheduleRequests",
					"description": "In PIM, retrieve the requests for role eligibilities for principals made through the unifiedRoleEligibilityScheduleRequest object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Create Role Eligibility Schedule Requests",
					"value": "Role Management Entitlement Management Create Role Eligibility Schedule Requests",
					"action": "Create roleEligibilityScheduleRequest",
					"description": "In PIM, request for a role eligibility for a principal through the unifiedRoleEligibilityScheduleRequest object. This operation allows both admins and eligible users to add, revoke, or extend eligible assignments.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Delete Role Eligibility Schedule Requests",
					"value": "Role Management Entitlement Management Delete Role Eligibility Schedule Requests",
					"action": "Delete navigation property roleEligibilityScheduleRequests for roleManagement",
					"description": "Delete navigation property roleEligibilityScheduleRequests for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Get Role Eligibility Schedule Requests",
					"value": "Role Management Entitlement Management Get Role Eligibility Schedule Requests",
					"action": "Get roleEligibilityScheduleRequests from roleManagement",
					"description": "Requests for role eligibilities for principals through PIM.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Update Role Eligibility Schedule Requests",
					"value": "Role Management Entitlement Management Update Role Eligibility Schedule Requests",
					"action": "Update the navigation property roleEligibilityScheduleRequests in roleManagement",
					"description": "Update the navigation property roleEligibilityScheduleRequests in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Eligibility Schedule Requests Get App Scope",
					"value": "Role Management Entitlement Management Role Eligibility Schedule Requests Get App Scope",
					"action": "Get appScope from roleManagement",
					"description": "Read-only property with details of the app-specific scope when the role eligibility is scoped to an app. Nullable. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/appScope"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Eligibility Schedule Requests Get Directory Scope",
					"value": "Role Management Entitlement Management Role Eligibility Schedule Requests Get Directory Scope",
					"action": "Get directoryScope from roleManagement",
					"description": "The directory object that is the scope of the role eligibility. Read-only. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/directoryScope"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Eligibility Schedule Requests Get Principal",
					"value": "Role Management Entitlement Management Role Eligibility Schedule Requests Get Principal",
					"action": "Get principal from roleManagement",
					"description": "The principal that's getting a role eligibility through the request. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/principal"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Eligibility Schedule Requests Get Role Definition",
					"value": "Role Management Entitlement Management Role Eligibility Schedule Requests Get Role Definition",
					"action": "Get roleDefinition from roleManagement",
					"description": "Detailed information for the unifiedRoleDefinition object that is referenced through the roleDefinitionId property. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/roleDefinition"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Eligibility Schedule Requests Get Target Schedule",
					"value": "Role Management Entitlement Management Role Eligibility Schedule Requests Get Target Schedule",
					"action": "Get targetSchedule from roleManagement",
					"description": "The schedule for a role eligibility that is referenced through the targetScheduleId property. Supports $expand.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/targetSchedule"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management List Role Eligibility Schedules",
					"value": "Role Management Entitlement Management List Role Eligibility Schedules",
					"action": "List roleEligibilitySchedules",
					"description": "Get the unifiedRoleEligibilitySchedule resources from the roleEligibilitySchedules navigation property.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilitySchedules"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Create Role Eligibility Schedules",
					"value": "Role Management Entitlement Management Create Role Eligibility Schedules",
					"action": "Create new navigation property to roleEligibilitySchedules for roleManagement",
					"description": "Create new navigation property to roleEligibilitySchedules for roleManagement",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleEligibilitySchedules"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Delete Role Eligibility Schedules",
					"value": "Role Management Entitlement Management Delete Role Eligibility Schedules",
					"action": "Delete navigation property roleEligibilitySchedules for roleManagement",
					"description": "Delete navigation property roleEligibilitySchedules for roleManagement",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/roleManagement/entitlementManagement/roleEligibilitySchedules/{{$parameter[\"unifiedRoleEligibilitySchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Get Role Eligibility Schedules",
					"value": "Role Management Entitlement Management Get Role Eligibility Schedules",
					"action": "Get roleEligibilitySchedules from roleManagement",
					"description": "Schedules for role eligibility operations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/roleManagement/entitlementManagement/roleEligibilitySchedules/{{$parameter[\"unifiedRoleEligibilitySchedule-id\"]}}"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Update Role Eligibility Schedules",
					"value": "Role Management Entitlement Management Update Role Eligibility Schedules",
					"action": "Update the navigation property roleEligibilitySchedules in roleManagement",
					"description": "Update the navigation property roleEligibilitySchedules in roleManagement",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/roleManagement/entitlementManagement/roleEligibilitySchedules/{{$parameter[\"unifiedRoleEligibilitySchedule-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /roleManagement/directory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Delete Directory"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Delete Directory"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Get Directory"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Get Directory"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Get Directory"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Update Directory"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Update Directory"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignmentScheduleInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignmentScheduleInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}/activatedUsing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Instances Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Instances Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Instances Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignmentScheduleRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignmentScheduleRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/activatedUsing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/directoryScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/principal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/roleDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/targetSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentSchedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignmentSchedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignmentSchedules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}/activatedUsing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedules Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedules Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedules Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Delete App Scope"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Delete App Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Update App Scope"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/appScope<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Update App Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/directoryScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/principal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Principal"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleAssignments/{unifiedRoleAssignment-id}/roleDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Assignments Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleDefinitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleDefinitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleDefinitions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Create Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Create Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Delete Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Delete Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Get Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Get Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Get Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Update Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Definitions Update Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleEligibilityScheduleInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleEligibilityScheduleInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleEligibilityScheduleRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleEligibilityScheduleRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/directoryScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/principal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/roleDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/targetSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilitySchedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleEligibilitySchedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleEligibilitySchedules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Create Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/directory/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Delete Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/directory/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Get Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/directory/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Directory Update Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Delete Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Delete Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Get Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Get Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Get Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Update Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Update Entitlement Management"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignmentScheduleInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignmentScheduleInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Assignment Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleInstances/{unifiedRoleAssignmentScheduleInstance-id}/activatedUsing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Instances Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Instances Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Instances Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignmentScheduleRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignmentScheduleRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Assignment Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/activatedUsing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/directoryScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/principal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/roleDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/targetSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentSchedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignmentSchedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignmentSchedules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Assignment Schedules"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignmentSchedules/{unifiedRoleAssignmentSchedule-id}/activatedUsing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedules Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedules Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedules Get Activated Using"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignments<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Delete App Scope"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Delete App Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Update App Scope"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/appScope<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Update App Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/directoryScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/principal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Principal"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleAssignments/{unifiedRoleAssignment-id}/roleDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignments Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleDefinitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleDefinitions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleDefinitions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Definitions"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions List Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Create Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Create Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Delete Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Delete Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Get Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Get Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Get Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Update Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleDefinitions/{unifiedRoleDefinition-id}/inheritsPermissionsFrom/{unifiedRoleDefinition-id1}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Definitions Update Inherits Permissions From"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleEligibilityScheduleInstances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleEligibilityScheduleInstances<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleEligibilityScheduleInstances/{unifiedRoleEligibilityScheduleInstance-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Eligibility Schedule Instances"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleEligibilityScheduleRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleEligibilityScheduleRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Eligibility Schedule Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/appScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get App Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/directoryScope",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Directory Scope"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/principal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Principal"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/roleDefinition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Role Definition"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/targetSchedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Get Target Schedule"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilitySchedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "Show only the first n items",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "Skip the first n items",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "%24search",
			"description": "Search items by search phrases",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "Filter items by property values",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Count",
			"name": "%24count",
			"description": "Include count of items",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "$count",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "Order items by property values",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management List Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleEligibilitySchedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleEligibilitySchedules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Create Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "DELETE /roleManagement/entitlementManagement/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "If Match",
			"name": "If-Match",
			"description": "ETag",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"If-Match": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Delete Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "GET /roleManagement/entitlementManagement/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Get Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Eligibility Schedules"
					]
				}
			}
		},
		{
			"displayName": "PATCH /roleManagement/entitlementManagement/roleEligibilitySchedules/{unifiedRoleEligibilitySchedule-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Rbac Application"
					],
					"operation": [
						"Role Management Entitlement Management Update Role Eligibility Schedules"
					]
				}
			}
		},
];
