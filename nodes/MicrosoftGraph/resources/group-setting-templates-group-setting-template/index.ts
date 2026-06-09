import type { INodeProperties } from 'n8n-workflow';

export const groupSettingTemplatesGroupSettingTemplateDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Group Setting Templates Group Setting Template"
					]
				}
			},
			"options": [
				{
					"name": "Group Setting Templates Group Setting Template List Group Setting Template",
					"value": "Group Setting Templates Group Setting Template List Group Setting Template",
					"action": "List groupSettingTemplates",
					"description": "Group setting templates represents a set of templates from which group settings may be created and used within a tenant. This operation retrieves the list of available groupSettingTemplates objects.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groupSettingTemplates"
						}
					}
				},
				{
					"name": "Group Setting Templates Group Setting Template Create Group Setting Template",
					"value": "Group Setting Templates Group Setting Template Create Group Setting Template",
					"action": "Add new entity to groupSettingTemplates",
					"description": "Add new entity to groupSettingTemplates",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/groupSettingTemplates"
						}
					}
				},
				{
					"name": "Group Setting Templates Group Setting Template Delete Group Setting Template",
					"value": "Group Setting Templates Group Setting Template Delete Group Setting Template",
					"action": "Delete entity from groupSettingTemplates",
					"description": "Delete entity from groupSettingTemplates",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/groupSettingTemplates/{{$parameter[\"groupSettingTemplate-id\"]}}"
						}
					}
				},
				{
					"name": "Group Setting Templates Group Setting Template Get Group Setting Template",
					"value": "Group Setting Templates Group Setting Template Get Group Setting Template",
					"action": "Get a group setting template",
					"description": "A group setting template represents a template of settings from which settings may be created within a tenant. This operation allows retrieval of the properties of the groupSettingTemplate object, including the available settings and their defaults.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groupSettingTemplates/{{$parameter[\"groupSettingTemplate-id\"]}}"
						}
					}
				},
				{
					"name": "Group Setting Templates Group Setting Template Update Group Setting Template",
					"value": "Group Setting Templates Group Setting Template Update Group Setting Template",
					"action": "Update entity in groupSettingTemplates",
					"description": "Update entity in groupSettingTemplates",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/groupSettingTemplates/{{$parameter[\"groupSettingTemplate-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /groupSettingTemplates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template List Group Setting Template"
					]
				}
			}
		},
		{
			"displayName": "POST /groupSettingTemplates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Create Group Setting Template"
					]
				}
			}
		},
		{
			"displayName": "POST /groupSettingTemplates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Create Group Setting Template"
					]
				}
			}
		},
		{
			"displayName": "DELETE /groupSettingTemplates/{groupSettingTemplate-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Delete Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Delete Group Setting Template"
					]
				}
			}
		},
		{
			"displayName": "GET /groupSettingTemplates/{groupSettingTemplate-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Get Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Get Group Setting Template"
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
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Get Group Setting Template"
					]
				}
			}
		},
		{
			"displayName": "PATCH /groupSettingTemplates/{groupSettingTemplate-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Update Group Setting Template"
					]
				}
			}
		},
		{
			"displayName": "PATCH /groupSettingTemplates/{groupSettingTemplate-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Setting Templates Group Setting Template"
					],
					"operation": [
						"Group Setting Templates Group Setting Template Update Group Setting Template"
					]
				}
			}
		},
];
