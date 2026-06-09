import type { INodeProperties } from 'n8n-workflow';

export const usersUserSettingsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					]
				}
			},
			"options": [
				{
					"name": "Users Delete Settings",
					"value": "Users Delete Settings",
					"action": "Delete navigation property settings for users",
					"description": "Delete navigation property settings for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/settings"
						}
					}
				},
				{
					"name": "Users Get Settings",
					"value": "Users Get Settings",
					"action": "Get settings from users",
					"description": "Get settings from users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/settings"
						}
					}
				},
				{
					"name": "Users Update Settings",
					"value": "Users Update Settings",
					"action": "Update the navigation property settings in users",
					"description": "Update the navigation property settings in users",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/settings"
						}
					}
				},
				{
					"name": "Users Settings Delete Shift Preferences",
					"value": "Users Settings Delete Shift Preferences",
					"action": "Delete navigation property shiftPreferences for users",
					"description": "Delete navigation property shiftPreferences for users",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/users/{{$parameter[\"user-id\"]}}/settings/shiftPreferences"
						}
					}
				},
				{
					"name": "Users Settings Get Shift Preferences",
					"value": "Users Settings Get Shift Preferences",
					"action": "Get shiftPreferences",
					"description": "Retrieve the properties and relationships of a shiftPreferences object by ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/users/{{$parameter[\"user-id\"]}}/settings/shiftPreferences"
						}
					}
				},
				{
					"name": "Users Settings Update Shift Preferences",
					"value": "Users Settings Update Shift Preferences",
					"action": "Update shiftPreferences",
					"description": "Update the properties and relationships of a shiftPreferences object.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/users/{{$parameter[\"user-id\"]}}/settings/shiftPreferences"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /users/{user-id}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					],
					"operation": [
						"Users Delete Settings"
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
						"Users User Settings"
					],
					"operation": [
						"Users Delete Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					],
					"operation": [
						"Users Get Settings"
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
						"Users User Settings"
					],
					"operation": [
						"Users Get Settings"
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
						"Users User Settings"
					],
					"operation": [
						"Users Get Settings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					],
					"operation": [
						"Users Update Settings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/settings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					],
					"operation": [
						"Users Update Settings"
					]
				}
			}
		},
		{
			"displayName": "DELETE /users/{user-id}/settings/shiftPreferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					],
					"operation": [
						"Users Settings Delete Shift Preferences"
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
						"Users User Settings"
					],
					"operation": [
						"Users Settings Delete Shift Preferences"
					]
				}
			}
		},
		{
			"displayName": "GET /users/{user-id}/settings/shiftPreferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					],
					"operation": [
						"Users Settings Get Shift Preferences"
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
						"Users User Settings"
					],
					"operation": [
						"Users Settings Get Shift Preferences"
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
						"Users User Settings"
					],
					"operation": [
						"Users Settings Get Shift Preferences"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/settings/shiftPreferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					],
					"operation": [
						"Users Settings Update Shift Preferences"
					]
				}
			}
		},
		{
			"displayName": "PATCH /users/{user-id}/settings/shiftPreferences<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users User Settings"
					],
					"operation": [
						"Users Settings Update Shift Preferences"
					]
				}
			}
		},
];
