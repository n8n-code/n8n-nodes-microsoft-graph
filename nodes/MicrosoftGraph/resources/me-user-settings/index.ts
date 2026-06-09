import type { INodeProperties } from 'n8n-workflow';

export const meUserSettingsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					]
				}
			},
			"options": [
				{
					"name": "Me Delete Settings",
					"value": "Me Delete Settings",
					"action": "Delete navigation property settings for me",
					"description": "Delete navigation property settings for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/settings"
						}
					}
				},
				{
					"name": "Me Get Settings",
					"value": "Me Get Settings",
					"action": "Get settings from me",
					"description": "Get settings from me",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/settings"
						}
					}
				},
				{
					"name": "Me Update Settings",
					"value": "Me Update Settings",
					"action": "Update the navigation property settings in me",
					"description": "Update the navigation property settings in me",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/settings"
						}
					}
				},
				{
					"name": "Me Settings Delete Shift Preferences",
					"value": "Me Settings Delete Shift Preferences",
					"action": "Delete navigation property shiftPreferences for me",
					"description": "Delete navigation property shiftPreferences for me",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/me/settings/shiftPreferences"
						}
					}
				},
				{
					"name": "Me Settings Get Shift Preferences",
					"value": "Me Settings Get Shift Preferences",
					"action": "Get shiftPreferences",
					"description": "Retrieve the properties and relationships of a shiftPreferences object by ID.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/me/settings/shiftPreferences"
						}
					}
				},
				{
					"name": "Me Settings Update Shift Preferences",
					"value": "Me Settings Update Shift Preferences",
					"action": "Update shiftPreferences",
					"description": "Update the properties and relationships of a shiftPreferences object.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/me/settings/shiftPreferences"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /me/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					],
					"operation": [
						"Me Delete Settings"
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
						"Me User Settings"
					],
					"operation": [
						"Me Delete Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /me/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					],
					"operation": [
						"Me Get Settings"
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
						"Me User Settings"
					],
					"operation": [
						"Me Get Settings"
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
						"Me User Settings"
					],
					"operation": [
						"Me Get Settings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					],
					"operation": [
						"Me Update Settings"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/settings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					],
					"operation": [
						"Me Update Settings"
					]
				}
			}
		},
		{
			"displayName": "DELETE /me/settings/shiftPreferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					],
					"operation": [
						"Me Settings Delete Shift Preferences"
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
						"Me User Settings"
					],
					"operation": [
						"Me Settings Delete Shift Preferences"
					]
				}
			}
		},
		{
			"displayName": "GET /me/settings/shiftPreferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					],
					"operation": [
						"Me Settings Get Shift Preferences"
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
						"Me User Settings"
					],
					"operation": [
						"Me Settings Get Shift Preferences"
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
						"Me User Settings"
					],
					"operation": [
						"Me Settings Get Shift Preferences"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/settings/shiftPreferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					],
					"operation": [
						"Me Settings Update Shift Preferences"
					]
				}
			}
		},
		{
			"displayName": "PATCH /me/settings/shiftPreferences<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Me User Settings"
					],
					"operation": [
						"Me Settings Update Shift Preferences"
					]
				}
			}
		},
];
