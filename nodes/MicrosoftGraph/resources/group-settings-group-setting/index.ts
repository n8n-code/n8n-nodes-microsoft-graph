import type { INodeProperties } from 'n8n-workflow';

export const groupSettingsGroupSettingDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Group Settings Group Setting"
					]
				}
			},
			"options": [
				{
					"name": "Group Settings Group Setting List Group Setting",
					"value": "Group Settings Group Setting List Group Setting",
					"action": "List settings",
					"description": "Retrieve a list of tenant-level or group-specific group settings objects.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groupSettings"
						}
					}
				},
				{
					"name": "Group Settings Group Setting Create Group Setting",
					"value": "Group Settings Group Setting Create Group Setting",
					"action": "Create settings",
					"description": "Create a new setting based on the templates available in groupSettingTemplates. These settings can be at the tenant-level or at the group level. Group settings apply to only Microsoft 365 groups. The template named `Group.Unified` can be used to configure tenant-wide Microsoft 365 group settings, while the template named `Group.Unified.Guest` can be used to configure group-specific settings.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/groupSettings"
						}
					}
				},
				{
					"name": "Group Settings Group Setting Delete Group Setting",
					"value": "Group Settings Group Setting Delete Group Setting",
					"action": "Delete a group setting",
					"description": "Delete a tenant-level or group-specific groupSetting object.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/groupSettings/{{$parameter[\"groupSetting-id\"]}}"
						}
					}
				},
				{
					"name": "Group Settings Group Setting Get Group Setting",
					"value": "Group Settings Group Setting Get Group Setting",
					"action": "Get groupSetting",
					"description": "Retrieve the properties of a specific group setting object. The setting can be a tenant-level or group-specific setting.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groupSettings/{{$parameter[\"groupSetting-id\"]}}"
						}
					}
				},
				{
					"name": "Group Settings Group Setting Update Group Setting",
					"value": "Group Settings Group Setting Update Group Setting",
					"action": "Update groupSetting",
					"description": "Update the properties of a groupSetting object for tenant-wide group settings or a specific group setting.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/groupSettings/{{$parameter[\"groupSetting-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /groupSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting List Group Setting"
					]
				}
			}
		},
		{
			"displayName": "POST /groupSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Create Group Setting"
					]
				}
			}
		},
		{
			"displayName": "POST /groupSettings<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Create Group Setting"
					]
				}
			}
		},
		{
			"displayName": "DELETE /groupSettings/{groupSetting-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Delete Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Delete Group Setting"
					]
				}
			}
		},
		{
			"displayName": "GET /groupSettings/{groupSetting-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Get Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Get Group Setting"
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
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Get Group Setting"
					]
				}
			}
		},
		{
			"displayName": "PATCH /groupSettings/{groupSetting-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Update Group Setting"
					]
				}
			}
		},
		{
			"displayName": "PATCH /groupSettings/{groupSetting-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Settings Group Setting"
					],
					"operation": [
						"Group Settings Group Setting Update Group Setting"
					]
				}
			}
		},
];
