import type { INodeProperties } from 'n8n-workflow';

export const localizationsOrganizationalBrandingLocalizationDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					]
				}
			},
			"options": [
				{
					"name": "Localizations Organizational Branding Localization List Organizational Branding Localization",
					"value": "Localizations Organizational Branding Localization List Organizational Branding Localization",
					"action": "Get entities from localizations",
					"description": "Get entities from localizations",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/localizations"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Create Organizational Branding Localization",
					"value": "Localizations Organizational Branding Localization Create Organizational Branding Localization",
					"action": "Add new entity to localizations",
					"description": "Add new entity to localizations",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/localizations"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Delete Organizational Branding Localization",
					"value": "Localizations Organizational Branding Localization Delete Organizational Branding Localization",
					"action": "Delete entity from localizations",
					"description": "Delete entity from localizations",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Get Organizational Branding Localization",
					"value": "Localizations Organizational Branding Localization Get Organizational Branding Localization",
					"action": "Get entity from localizations by key",
					"description": "Get entity from localizations by key",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Update Organizational Branding Localization",
					"value": "Localizations Organizational Branding Localization Update Organizational Branding Localization",
					"action": "Update entity in localizations",
					"description": "Update entity in localizations",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Get Background Image",
					"value": "Localizations Organizational Branding Localization Get Background Image",
					"action": "Get backgroundImage for organizationalBrandingLocalization from localizations",
					"description": "Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}/backgroundImage"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Update Background Image",
					"value": "Localizations Organizational Branding Localization Update Background Image",
					"action": "Update backgroundImage for organizationalBrandingLocalization in localizations",
					"description": "Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}/backgroundImage"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Get Banner Logo",
					"value": "Localizations Organizational Branding Localization Get Banner Logo",
					"action": "Get bannerLogo for organizationalBrandingLocalization from localizations",
					"description": "A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}/bannerLogo"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Update Banner Logo",
					"value": "Localizations Organizational Branding Localization Update Banner Logo",
					"action": "Update bannerLogo for organizationalBrandingLocalization in localizations",
					"description": "A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}/bannerLogo"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Get Square Logo",
					"value": "Localizations Organizational Branding Localization Get Square Logo",
					"action": "Get squareLogo for organizationalBrandingLocalization from localizations",
					"description": "A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}/squareLogo"
						}
					}
				},
				{
					"name": "Localizations Organizational Branding Localization Update Square Logo",
					"value": "Localizations Organizational Branding Localization Update Square Logo",
					"action": "Update squareLogo for organizationalBrandingLocalization in localizations",
					"description": "A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/localizations/{{$parameter[\"organizationalBrandingLocalization-id\"]}}/squareLogo"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /localizations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization List Organizational Branding Localization"
					]
				}
			}
		},
		{
			"displayName": "POST /localizations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Create Organizational Branding Localization"
					]
				}
			}
		},
		{
			"displayName": "POST /localizations<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Create Organizational Branding Localization"
					]
				}
			}
		},
		{
			"displayName": "DELETE /localizations/{organizationalBrandingLocalization-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Delete Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Delete Organizational Branding Localization"
					]
				}
			}
		},
		{
			"displayName": "GET /localizations/{organizationalBrandingLocalization-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Get Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Get Organizational Branding Localization"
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
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Get Organizational Branding Localization"
					]
				}
			}
		},
		{
			"displayName": "PATCH /localizations/{organizationalBrandingLocalization-id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Update Organizational Branding Localization"
					]
				}
			}
		},
		{
			"displayName": "PATCH /localizations/{organizationalBrandingLocalization-id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Update Organizational Branding Localization"
					]
				}
			}
		},
		{
			"displayName": "GET /localizations/{organizationalBrandingLocalization-id}/backgroundImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Get Background Image"
					]
				}
			}
		},
		{
			"displayName": "PUT /localizations/{organizationalBrandingLocalization-id}/backgroundImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Update Background Image"
					]
				}
			}
		},
		{
			"displayName": "PUT /localizations/{organizationalBrandingLocalization-id}/backgroundImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Update Background Image"
					]
				}
			}
		},
		{
			"displayName": "GET /localizations/{organizationalBrandingLocalization-id}/bannerLogo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Get Banner Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /localizations/{organizationalBrandingLocalization-id}/bannerLogo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Update Banner Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /localizations/{organizationalBrandingLocalization-id}/bannerLogo<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Update Banner Logo"
					]
				}
			}
		},
		{
			"displayName": "GET /localizations/{organizationalBrandingLocalization-id}/squareLogo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Get Square Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /localizations/{organizationalBrandingLocalization-id}/squareLogo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Update Square Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /localizations/{organizationalBrandingLocalization-id}/squareLogo<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Localizations Organizational Branding Localization"
					],
					"operation": [
						"Localizations Organizational Branding Localization Update Square Logo"
					]
				}
			}
		},
];
