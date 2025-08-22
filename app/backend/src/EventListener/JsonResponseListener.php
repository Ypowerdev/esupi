<?php

namespace App\EventListener;

use Symfony\Component\HttpKernel\Event\ResponseEvent;
use Symfony\Component\HttpFoundation\JsonResponse;
class JsonResponseListener
{
    public function onKernelResponse(ResponseEvent $event): void
    {
        $response = $event->getResponse();
        if ($response instanceof JsonResponse) {
            $data = json_decode($response->getContent(), true);
            $response->setEncodingOptions(JSON_UNESCAPED_UNICODE | $response->getEncodingOptions());
            $response->setData($data);
        }
    }
}