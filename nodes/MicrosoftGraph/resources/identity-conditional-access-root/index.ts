import type { INodeProperties } from 'n8n-workflow';

export const identityConditionalAccessRootDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					]
				}
			},
			"options": [
				{
					"name": "Identity Delete Conditional Access",
					"value": "Identity Delete Conditional Access",
					"action": "Delete navigation property conditionalAccess for identity",
					"description": "Delete navigation property conditionalAccess for identity",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identity/conditionalAccess"
						}
					}
				},
				{
					"name": "Identity Get Conditional Access",
					"value": "Identity Get Conditional Access",
					"action": "Get conditionalAccess from identity",
					"description": "the entry point for the Conditional Access (CA) object model.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess"
						}
					}
				},
				{
					"name": "Identity Update Conditional Access",
					"value": "Identity Update Conditional Access",
					"action": "Update the navigation property conditionalAccess in identity",
					"description": "Update the navigation property conditionalAccess in identity",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identity/conditionalAccess"
						}
					}
				},
				{
					"name": "Identity Conditional Access List Authentication Context Class References",
					"value": "Identity Conditional Access List Authentication Context Class References",
					"action": "List authenticationContextClassReferences",
					"description": "Retrieve a list of authenticationContextClassReference objects.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess/authenticationContextClassReferences"
						}
					}
				},
				{
					"name": "Identity Conditional Access Create Authentication Context Class References",
					"value": "Identity Conditional Access Create Authentication Context Class References",
					"action": "Create new navigation property to authenticationContextClassReferences for identity",
					"description": "Create new navigation property to authenticationContextClassReferences for identity",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identity/conditionalAccess/authenticationContextClassReferences"
						}
					}
				},
				{
					"name": "Identity Conditional Access Delete Authentication Context Class References",
					"value": "Identity Conditional Access Delete Authentication Context Class References",
					"action": "Delete navigation property authenticationContextClassReferences for identity",
					"description": "Delete navigation property authenticationContextClassReferences for identity",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identity/conditionalAccess/authenticationContextClassReferences/{{$parameter[\"authenticationContextClassReference-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access Get Authentication Context Class References",
					"value": "Identity Conditional Access Get Authentication Context Class References",
					"action": "Get authenticationContextClassReferences from identity",
					"description": "Read-only. Nullable. Returns a collection of the specified authentication context class references.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess/authenticationContextClassReferences/{{$parameter[\"authenticationContextClassReference-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access Update Authentication Context Class References",
					"value": "Identity Conditional Access Update Authentication Context Class References",
					"action": "Update the navigation property authenticationContextClassReferences in identity",
					"description": "Update the navigation property authenticationContextClassReferences in identity",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identity/conditionalAccess/authenticationContextClassReferences/{{$parameter[\"authenticationContextClassReference-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access List Named Locations",
					"value": "Identity Conditional Access List Named Locations",
					"action": "List namedLocations",
					"description": "Get a list of namedLocation objects.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess/namedLocations"
						}
					}
				},
				{
					"name": "Identity Conditional Access Create Named Locations",
					"value": "Identity Conditional Access Create Named Locations",
					"action": "Create namedLocation",
					"description": "Create a new namedLocation object. Named locations can be either ipNamedLocation or countryNamedLocation objects.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identity/conditionalAccess/namedLocations"
						}
					}
				},
				{
					"name": "Identity Conditional Access Delete Named Locations",
					"value": "Identity Conditional Access Delete Named Locations",
					"action": "Delete navigation property namedLocations for identity",
					"description": "Delete navigation property namedLocations for identity",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identity/conditionalAccess/namedLocations/{{$parameter[\"namedLocation-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access Get Named Locations",
					"value": "Identity Conditional Access Get Named Locations",
					"action": "Get namedLocations from identity",
					"description": "Read-only. Nullable. Returns a collection of the specified named locations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess/namedLocations/{{$parameter[\"namedLocation-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access Update Named Locations",
					"value": "Identity Conditional Access Update Named Locations",
					"action": "Update the navigation property namedLocations in identity",
					"description": "Update the navigation property namedLocations in identity",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identity/conditionalAccess/namedLocations/{{$parameter[\"namedLocation-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access List Policies",
					"value": "Identity Conditional Access List Policies",
					"action": "List policies",
					"description": "Retrieve a list of conditionalAccessPolicy objects.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess/policies"
						}
					}
				},
				{
					"name": "Identity Conditional Access Create Policies",
					"value": "Identity Conditional Access Create Policies",
					"action": "Create conditionalAccessPolicy",
					"description": "Create a new conditionalAccessPolicy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identity/conditionalAccess/policies"
						}
					}
				},
				{
					"name": "Identity Conditional Access Delete Policies",
					"value": "Identity Conditional Access Delete Policies",
					"action": "Delete navigation property policies for identity",
					"description": "Delete navigation property policies for identity",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/identity/conditionalAccess/policies/{{$parameter[\"conditionalAccessPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access Get Policies",
					"value": "Identity Conditional Access Get Policies",
					"action": "Get policies from identity",
					"description": "Read-only. Nullable. Returns a collection of the specified Conditional Access (CA) policies.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess/policies/{{$parameter[\"conditionalAccessPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access Update Policies",
					"value": "Identity Conditional Access Update Policies",
					"action": "Update the navigation property policies in identity",
					"description": "Update the navigation property policies in identity",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identity/conditionalAccess/policies/{{$parameter[\"conditionalAccessPolicy-id\"]}}"
						}
					}
				},
				{
					"name": "Identity Conditional Access List Templates",
					"value": "Identity Conditional Access List Templates",
					"action": "List conditionalAccessTemplates",
					"description": "Get a list of the conditionalAccessTemplate objects and their properties.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess/templates"
						}
					}
				},
				{
					"name": "Identity Conditional Access Get Templates",
					"value": "Identity Conditional Access Get Templates",
					"action": "Get templates from identity",
					"description": "Read-only. Nullable. Returns a collection of the specified Conditional Access templates.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identity/conditionalAccess/templates/{{$parameter[\"conditionalAccessTemplate-id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /identity/conditionalAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Delete Conditional Access"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Delete Conditional Access"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Get Conditional Access"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Get Conditional Access"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Get Conditional Access"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity/conditionalAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Update Conditional Access"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity/conditionalAccess<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Update Conditional Access"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess/authenticationContextClassReferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Authentication Context Class References"
					]
				}
			}
		},
		{
			"displayName": "POST /identity/conditionalAccess/authenticationContextClassReferences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Create Authentication Context Class References"
					]
				}
			}
		},
		{
			"displayName": "POST /identity/conditionalAccess/authenticationContextClassReferences<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Create Authentication Context Class References"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identity/conditionalAccess/authenticationContextClassReferences/{authenticationContextClassReference-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Delete Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Delete Authentication Context Class References"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess/authenticationContextClassReferences/{authenticationContextClassReference-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Authentication Context Class References"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Authentication Context Class References"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity/conditionalAccess/authenticationContextClassReferences/{authenticationContextClassReference-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Update Authentication Context Class References"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity/conditionalAccess/authenticationContextClassReferences/{authenticationContextClassReference-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Update Authentication Context Class References"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess/namedLocations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Named Locations"
					]
				}
			}
		},
		{
			"displayName": "POST /identity/conditionalAccess/namedLocations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Create Named Locations"
					]
				}
			}
		},
		{
			"displayName": "POST /identity/conditionalAccess/namedLocations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Create Named Locations"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identity/conditionalAccess/namedLocations/{namedLocation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Delete Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Delete Named Locations"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess/namedLocations/{namedLocation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Named Locations"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Named Locations"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity/conditionalAccess/namedLocations/{namedLocation-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Update Named Locations"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity/conditionalAccess/namedLocations/{namedLocation-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Update Named Locations"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess/policies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /identity/conditionalAccess/policies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Create Policies"
					]
				}
			}
		},
		{
			"displayName": "POST /identity/conditionalAccess/policies<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Create Policies"
					]
				}
			}
		},
		{
			"displayName": "DELETE /identity/conditionalAccess/policies/{conditionalAccessPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Delete Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Delete Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess/policies/{conditionalAccessPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Policies"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Policies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity/conditionalAccess/policies/{conditionalAccessPolicy-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Update Policies"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identity/conditionalAccess/policies/{conditionalAccessPolicy-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Update Policies"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access List Templates"
					]
				}
			}
		},
		{
			"displayName": "GET /identity/conditionalAccess/templates/{conditionalAccessTemplate-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Templates"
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
						"Identity Conditional Access Root"
					],
					"operation": [
						"Identity Conditional Access Get Templates"
					]
				}
			}
		},
];
