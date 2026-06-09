import type { INodeProperties } from 'n8n-workflow';

export const roleManagementActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Actions"
					]
				}
			},
			"options": [
				{
					"name": "Role Management Directory Role Assignment Schedule Requests Unified Role Assignment Schedule Request Cancel",
					"value": "Role Management Directory Role Assignment Schedule Requests Unified Role Assignment Schedule Request Cancel",
					"action": "Invoke action cancel",
					"description": "Immediately cancel a unifiedRoleAssignmentScheduleRequest object that is in a `Granted` status, and have the system automatically delete the canceled request after 30 days. After calling this action, the **status** of the canceled **unifiedRoleAssignmentScheduleRequest** changes to `Canceled`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Role Management Directory Role Eligibility Schedule Requests Unified Role Eligibility Schedule Request Cancel",
					"value": "Role Management Directory Role Eligibility Schedule Requests Unified Role Eligibility Schedule Request Cancel",
					"action": "Invoke action cancel",
					"description": "Immediately cancel a unifiedRoleEligibilityScheduleRequest object whose status is `Granted` and have the system automatically delete the cancelled request after 30 days. After calling this action, the **status** of the cancelled **unifiedRoleEligibilityScheduleRequest** changes to `Revoked`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/directory/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Assignment Schedule Requests Unified Role Assignment Schedule Request Cancel",
					"value": "Role Management Entitlement Management Role Assignment Schedule Requests Unified Role Assignment Schedule Request Cancel",
					"action": "Invoke action cancel",
					"description": "Immediately cancel a unifiedRoleAssignmentScheduleRequest object that is in a `Granted` status, and have the system automatically delete the canceled request after 30 days. After calling this action, the **status** of the canceled **unifiedRoleAssignmentScheduleRequest** changes to `Canceled`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{{$parameter[\"unifiedRoleAssignmentScheduleRequest-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Role Management Entitlement Management Role Eligibility Schedule Requests Unified Role Eligibility Schedule Request Cancel",
					"value": "Role Management Entitlement Management Role Eligibility Schedule Requests Unified Role Eligibility Schedule Request Cancel",
					"action": "Invoke action cancel",
					"description": "Immediately cancel a unifiedRoleEligibilityScheduleRequest object whose status is `Granted` and have the system automatically delete the cancelled request after 30 days. After calling this action, the **status** of the cancelled **unifiedRoleEligibilityScheduleRequest** changes to `Revoked`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{{$parameter[\"unifiedRoleEligibilityScheduleRequest-id\"]}}/microsoft.graph.cancel"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /roleManagement/directory/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Actions"
					],
					"operation": [
						"Role Management Directory Role Assignment Schedule Requests Unified Role Assignment Schedule Request Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/directory/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Actions"
					],
					"operation": [
						"Role Management Directory Role Eligibility Schedule Requests Unified Role Eligibility Schedule Request Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleAssignmentScheduleRequests/{unifiedRoleAssignmentScheduleRequest-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Actions"
					],
					"operation": [
						"Role Management Entitlement Management Role Assignment Schedule Requests Unified Role Assignment Schedule Request Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /roleManagement/entitlementManagement/roleEligibilityScheduleRequests/{unifiedRoleEligibilityScheduleRequest-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Role Management Actions"
					],
					"operation": [
						"Role Management Entitlement Management Role Eligibility Schedule Requests Unified Role Eligibility Schedule Request Cancel"
					]
				}
			}
		},
];
