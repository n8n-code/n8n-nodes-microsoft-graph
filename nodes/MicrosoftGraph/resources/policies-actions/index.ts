import type { INodeProperties } from 'n8n-workflow';

export const policiesActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					]
				}
			},
			"options": [
				{
					"name": "Policies Cross Tenant Access Policy Default Reset To System Default",
					"value": "Policies Cross Tenant Access Policy Default Reset To System Default",
					"action": "Invoke action resetToSystemDefault",
					"description": "Reset any changes made to the default configuration in a cross-tenant access policy back to the system default.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/policies/crossTenantAccessPolicy/default/microsoft.graph.resetToSystemDefault"
						}
					}
				},
				{
					"name": "Policies Feature Rollout Policies Feature Rollout Policy Applies To Get Available Extension Properties",
					"value": "Policies Feature Rollout Policies Feature Rollout Policy Applies To Get Available Extension Properties",
					"action": "Invoke action getAvailableExtensionProperties",
					"description": "Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/policies/featureRolloutPolicies/{{$parameter[\"featureRolloutPolicy-id\"]}}/appliesTo/microsoft.graph.getAvailableExtensionProperties"
						}
					}
				},
				{
					"name": "Policies Feature Rollout Policies Feature Rollout Policy Applies To Get By Ids",
					"value": "Policies Feature Rollout Policies Feature Rollout Policy Applies To Get By Ids",
					"action": "Invoke action getByIds",
					"description": "Return the directory objects specified in a list of IDs. Some common uses for this function are to:",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/policies/featureRolloutPolicies/{{$parameter[\"featureRolloutPolicy-id\"]}}/appliesTo/microsoft.graph.getByIds"
						}
					}
				},
				{
					"name": "Policies Feature Rollout Policies Feature Rollout Policy Applies To Validate Properties",
					"value": "Policies Feature Rollout Policies Feature Rollout Policy Applies To Validate Properties",
					"action": "Invoke action validateProperties",
					"description": "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/policies/featureRolloutPolicies/{{$parameter[\"featureRolloutPolicy-id\"]}}/appliesTo/microsoft.graph.validateProperties"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /policies/crossTenantAccessPolicy/default/microsoft.graph.resetToSystemDefault",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Cross Tenant Access Policy Default Reset To System Default"
					]
				}
			}
		},
		{
			"displayName": "POST /policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/microsoft.graph.getAvailableExtensionProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "Is Synced From On Premises",
			"name": "isSyncedFromOnPremises",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "isSyncedFromOnPremises",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/microsoft.graph.getByIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "POST /policies/featureRolloutPolicies/{featureRolloutPolicy-id}/appliesTo/microsoft.graph.validateProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Entity Type",
			"name": "entityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "entityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Mail Nickname",
			"name": "mailNickname",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mailNickname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "On Behalf Of User Id",
			"name": "onBehalfOfUserId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "onBehalfOfUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Policies Actions"
					],
					"operation": [
						"Policies Feature Rollout Policies Feature Rollout Policy Applies To Validate Properties"
					]
				}
			}
		},
];
