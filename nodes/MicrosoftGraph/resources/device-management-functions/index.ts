import type { INodeProperties } from 'n8n-workflow';

export const deviceManagementFunctionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					]
				}
			},
			"options": [
				{
					"name": "Device Management Apple Push Notification Certificate Download Apple Push Notification Certificate Signing Request",
					"value": "Device Management Apple Push Notification Certificate Download Apple Push Notification Certificate Signing Request",
					"action": "Invoke function downloadApplePushNotificationCertificateSigningRequest",
					"description": "Download Apple push notification certificate signing request",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/applePushNotificationCertificate/microsoft.graph.downloadApplePushNotificationCertificateSigningRequest()"
						}
					}
				},
				{
					"name": "Device Management Audit Events Get Audit Activity Types",
					"value": "Device Management Audit Events Get Audit Activity Types",
					"action": "Invoke function getAuditActivityTypes",
					"description": "Invoke function getAuditActivityTypes",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/auditEvents/microsoft.graph.getAuditActivityTypes(category='{{$parameter[\"category\"]}}')"
						}
					}
				},
				{
					"name": "Device Management Audit Events Get Audit Categories",
					"value": "Device Management Audit Events Get Audit Categories",
					"action": "Invoke function getAuditCategories",
					"description": "Invoke function getAuditCategories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/auditEvents/microsoft.graph.getAuditCategories()"
						}
					}
				},
				{
					"name": "Device Management Device Configurations Device Configuration Get Oma Setting Plain Text Value",
					"value": "Device Management Device Configurations Device Configuration Get Oma Setting Plain Text Value",
					"action": "Invoke function getOmaSettingPlainTextValue",
					"description": "Invoke function getOmaSettingPlainTextValue",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/deviceConfigurations/{{$parameter[\"deviceConfiguration-id\"]}}/microsoft.graph.getOmaSettingPlainTextValue(secretReferenceValueId='{{$parameter[\"secretReferenceValueId\"]}}')"
						}
					}
				},
				{
					"name": "Device Management Get Effective Permissions",
					"value": "Device Management Get Effective Permissions",
					"action": "Invoke function getEffectivePermissions",
					"description": "Retrieves the effective permissions of the currently authenticated user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/microsoft.graph.getEffectivePermissions(scope='{{$parameter[\"scope\"]}}')"
						}
					}
				},
				{
					"name": "Device Management Verify Windows Enrollment Auto Discovery",
					"value": "Device Management Verify Windows Enrollment Auto Discovery",
					"action": "Invoke function verifyWindowsEnrollmentAutoDiscovery",
					"description": "Invoke function verifyWindowsEnrollmentAutoDiscovery",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/deviceManagement/microsoft.graph.verifyWindowsEnrollmentAutoDiscovery(domainName='{{$parameter[\"domainName\"]}}')"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /deviceManagement/applePushNotificationCertificate/microsoft.graph.downloadApplePushNotificationCertificateSigningRequest()",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Apple Push Notification Certificate Download Apple Push Notification Certificate Signing Request"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/auditEvents/microsoft.graph.getAuditActivityTypes(category='{category}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Activity Types"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"required": true,
			"description": "Usage: category='{category}'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Activity Types"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Activity Types"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Activity Types"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Activity Types"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Activity Types"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Activity Types"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/auditEvents/microsoft.graph.getAuditCategories()",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Categories"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Categories"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Categories"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Categories"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Categories"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Audit Events Get Audit Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/deviceConfigurations/{deviceConfiguration-id}/microsoft.graph.getOmaSettingPlainTextValue(secretReferenceValueId='{secretReferenceValueId}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Device Configurations Device Configuration Get Oma Setting Plain Text Value"
					]
				}
			}
		},
		{
			"displayName": "Secret Reference Value ID",
			"name": "secretReferenceValueId",
			"required": true,
			"description": "Usage: secretReferenceValueId='{secretReferenceValueId}'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Device Configurations Device Configuration Get Oma Setting Plain Text Value"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/microsoft.graph.getEffectivePermissions(scope='{scope}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Get Effective Permissions"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"required": true,
			"description": "Usage: scope='{scope}'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Get Effective Permissions"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Get Effective Permissions"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Get Effective Permissions"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Get Effective Permissions"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Get Effective Permissions"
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
						"Device Management Functions"
					],
					"operation": [
						"Device Management Get Effective Permissions"
					]
				}
			}
		},
		{
			"displayName": "GET /deviceManagement/microsoft.graph.verifyWindowsEnrollmentAutoDiscovery(domainName='{domainName}')",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Verify Windows Enrollment Auto Discovery"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"required": true,
			"description": "Usage: domainName='{domainName}'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Device Management Functions"
					],
					"operation": [
						"Device Management Verify Windows Enrollment Auto Discovery"
					]
				}
			}
		},
];
