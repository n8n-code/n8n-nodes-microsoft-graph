import type { INodeProperties } from 'n8n-workflow';

export const privacySubjectRightsRequestDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					]
				}
			},
			"options": [
				{
					"name": "Privacy List Subject Rights Requests",
					"value": "Privacy List Subject Rights Requests",
					"action": "List subjectRightsRequests",
					"description": "Get a list of subjectRightsRequest objects and their properties.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/privacy/subjectRightsRequests"
						}
					}
				},
				{
					"name": "Privacy Create Subject Rights Requests",
					"value": "Privacy Create Subject Rights Requests",
					"action": "Create subjectRightsRequest",
					"description": "Create a new subjectRightsRequest object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/privacy/subjectRightsRequests"
						}
					}
				},
				{
					"name": "Privacy Delete Subject Rights Requests",
					"value": "Privacy Delete Subject Rights Requests",
					"action": "Delete navigation property subjectRightsRequests for privacy",
					"description": "Delete navigation property subjectRightsRequests for privacy",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Privacy Get Subject Rights Requests",
					"value": "Privacy Get Subject Rights Requests",
					"action": "Get subjectRightsRequests from privacy",
					"description": "Get subjectRightsRequests from privacy",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Privacy Update Subject Rights Requests",
					"value": "Privacy Update Subject Rights Requests",
					"action": "Update the navigation property subjectRightsRequests in privacy",
					"description": "Update the navigation property subjectRightsRequests in privacy",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}"
						}
					}
				},
				{
					"name": "Privacy Subject Rights Requests List Notes",
					"value": "Privacy Subject Rights Requests List Notes",
					"action": "List notes",
					"description": "Get the list of authored notes assoicated with a subject rights request. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}/notes"
						}
					}
				},
				{
					"name": "Privacy Subject Rights Requests Create Notes",
					"value": "Privacy Subject Rights Requests Create Notes",
					"action": "Create authoredNote",
					"description": "Create a new authoredNote object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}/notes"
						}
					}
				},
				{
					"name": "Privacy Subject Rights Requests Delete Notes",
					"value": "Privacy Subject Rights Requests Delete Notes",
					"action": "Delete navigation property notes for privacy",
					"description": "Delete navigation property notes for privacy",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}/notes/{{$parameter[\"authoredNote-id\"]}}"
						}
					}
				},
				{
					"name": "Privacy Subject Rights Requests Get Notes",
					"value": "Privacy Subject Rights Requests Get Notes",
					"action": "Get notes from privacy",
					"description": "List of notes associcated with the request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}/notes/{{$parameter[\"authoredNote-id\"]}}"
						}
					}
				},
				{
					"name": "Privacy Subject Rights Requests Update Notes",
					"value": "Privacy Subject Rights Requests Update Notes",
					"action": "Update the navigation property notes in privacy",
					"description": "Update the navigation property notes in privacy",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}/notes/{{$parameter[\"authoredNote-id\"]}}"
						}
					}
				},
				{
					"name": "Privacy Subject Rights Requests Get Team",
					"value": "Privacy Subject Rights Requests Get Team",
					"action": "Get team from privacy",
					"description": "Information about the Microsoft Teams team that was created for the request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/privacy/subjectRightsRequests/{{$parameter[\"subjectRightsRequest-id\"]}}/team"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /privacy/subjectRightsRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy List Subject Rights Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /privacy/subjectRightsRequests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Create Subject Rights Requests"
					]
				}
			}
		},
		{
			"displayName": "POST /privacy/subjectRightsRequests<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Create Subject Rights Requests"
					]
				}
			}
		},
		{
			"displayName": "DELETE /privacy/subjectRightsRequests/{subjectRightsRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Delete Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Delete Subject Rights Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /privacy/subjectRightsRequests/{subjectRightsRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Get Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Get Subject Rights Requests"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Get Subject Rights Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /privacy/subjectRightsRequests/{subjectRightsRequest-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Update Subject Rights Requests"
					]
				}
			}
		},
		{
			"displayName": "PATCH /privacy/subjectRightsRequests/{subjectRightsRequest-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Update Subject Rights Requests"
					]
				}
			}
		},
		{
			"displayName": "GET /privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests List Notes"
					]
				}
			}
		},
		{
			"displayName": "POST /privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Create Notes"
					]
				}
			}
		},
		{
			"displayName": "POST /privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Create Notes"
					]
				}
			}
		},
		{
			"displayName": "DELETE /privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Delete Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Delete Notes"
					]
				}
			}
		},
		{
			"displayName": "GET /privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Get Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Get Notes"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Get Notes"
					]
				}
			}
		},
		{
			"displayName": "PATCH /privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Update Notes"
					]
				}
			}
		},
		{
			"displayName": "PATCH /privacy/subjectRightsRequests/{subjectRightsRequest-id}/notes/{authoredNote-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Update Notes"
					]
				}
			}
		},
		{
			"displayName": "GET /privacy/subjectRightsRequests/{subjectRightsRequest-id}/team",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Get Team"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Get Team"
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
						"Privacy Subject Rights Request"
					],
					"operation": [
						"Privacy Subject Rights Requests Get Team"
					]
				}
			}
		},
];
