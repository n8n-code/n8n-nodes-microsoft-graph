import type { INodeProperties } from 'n8n-workflow';

export const brandingOrganizationalBrandingDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					]
				}
			},
			"options": [
				{
					"name": "Branding Organizational Branding Get Organizational Branding",
					"value": "Branding Organizational Branding Get Organizational Branding",
					"action": "Get branding",
					"description": "Get branding",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/branding"
						}
					}
				},
				{
					"name": "Branding Organizational Branding Update Organizational Branding",
					"value": "Branding Organizational Branding Update Organizational Branding",
					"action": "Update branding",
					"description": "Update branding",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/branding"
						}
					}
				},
				{
					"name": "Branding Organizational Branding Get Background Image",
					"value": "Branding Organizational Branding Get Background Image",
					"action": "Get backgroundImage for organizationalBranding from branding",
					"description": "Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/branding/backgroundImage"
						}
					}
				},
				{
					"name": "Branding Organizational Branding Update Background Image",
					"value": "Branding Organizational Branding Update Background Image",
					"action": "Update backgroundImage for organizationalBranding in branding",
					"description": "Image that appears as the background of the sign-in page. The allowed types are PNG or JPEG not smaller than 300 KB and not larger than 1920 × 1080 pixels. A smaller image will reduce bandwidth requirements and make the page load faster.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/branding/backgroundImage"
						}
					}
				},
				{
					"name": "Branding Organizational Branding Get Banner Logo",
					"value": "Branding Organizational Branding Get Banner Logo",
					"action": "Get bannerLogo for organizationalBranding from branding",
					"description": "A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/branding/bannerLogo"
						}
					}
				},
				{
					"name": "Branding Organizational Branding Update Banner Logo",
					"value": "Branding Organizational Branding Update Banner Logo",
					"action": "Update bannerLogo for organizationalBranding in branding",
					"description": "A banner version of your company logo that appears on the sign-in page. The allowed types are PNG or JPEG no larger than 36 × 245 pixels. We recommend using a transparent image with no padding around the logo.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/branding/bannerLogo"
						}
					}
				},
				{
					"name": "Branding Organizational Branding Get Square Logo",
					"value": "Branding Organizational Branding Get Square Logo",
					"action": "Get squareLogo for organizationalBranding from branding",
					"description": "A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/branding/squareLogo"
						}
					}
				},
				{
					"name": "Branding Organizational Branding Update Square Logo",
					"value": "Branding Organizational Branding Update Square Logo",
					"action": "Update squareLogo for organizationalBranding in branding",
					"description": "A square version of your company logo that appears in Windows 10 out-of-box experiences (OOBE) and when Windows Autopilot is enabled for deployment. Allowed types are PNG or JPEG no larger than 240 x 240 pixels and no more than 10 KB in size. We recommend using a transparent image with no padding around the logo.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/branding/squareLogo"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /branding",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Get Organizational Branding"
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
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Get Organizational Branding"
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
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Get Organizational Branding"
					]
				}
			}
		},
		{
			"displayName": "PATCH /branding",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Update Organizational Branding"
					]
				}
			}
		},
		{
			"displayName": "PATCH /branding<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Update Organizational Branding"
					]
				}
			}
		},
		{
			"displayName": "GET /branding/backgroundImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Get Background Image"
					]
				}
			}
		},
		{
			"displayName": "PUT /branding/backgroundImage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Update Background Image"
					]
				}
			}
		},
		{
			"displayName": "PUT /branding/backgroundImage<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Update Background Image"
					]
				}
			}
		},
		{
			"displayName": "GET /branding/bannerLogo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Get Banner Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /branding/bannerLogo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Update Banner Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /branding/bannerLogo<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Update Banner Logo"
					]
				}
			}
		},
		{
			"displayName": "GET /branding/squareLogo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Get Square Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /branding/squareLogo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Update Square Logo"
					]
				}
			}
		},
		{
			"displayName": "PUT /branding/squareLogo<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Branding Organizational Branding"
					],
					"operation": [
						"Branding Organizational Branding Update Square Logo"
					]
				}
			}
		},
];
