export async function POST(request) {
  try {
    const { prompt, model, imageCount, mode } = await request.json();

    // Validate input
    if (!prompt || prompt.trim().length === 0) {
      return Response.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Generate mock image gallery (in production, call actual AI API)
    const mockImages = Array.from({ length: imageCount || 4 }).map(
      (_, i) => `/gallery/${(i % 8) + 1}.jpg`
    );

    // Enhanced prompt (in production, this would be processed by AI)
    const enhancedPrompt = `${prompt} - Generated with ${model} model - Professional quality - High detail`;

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return Response.json({
      success: true,
      images: mockImages,
      prompt: enhancedPrompt,
      model,
      mode,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Generation error:', error);
    return Response.json(
      { error: 'Failed to generate images' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return Response.json({
    message: 'Image generation endpoint. Use POST method.',
    endpoint: '/api/generate',
    method: 'POST',
    body: {
      prompt: 'string (required)',
      model: 'string (optional)',
      imageCount: 'number (optional)',
      mode: 'string (optional)',
    },
  });
}
